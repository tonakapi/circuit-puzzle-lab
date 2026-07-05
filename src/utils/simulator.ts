import type { Cell, PartType } from "../types/game";

export type PortTypeEnum = "none" | "input" | "output" | "bidirectional";

// Local port configuration (rotation 0)
// Direction: up (0), right (1), down (2), left (3)
export const LOCAL_PORTS: Record<PartType, PortTypeEnum[]> = {
  empty: ["none", "none", "none", "none"],
  power: ["none", "output", "none", "none"], // Output from right
  wire: ["bidirectional", "bidirectional", "bidirectional", "bidirectional"], // All directions
  switch: ["none", "output", "none", "input"], // In from left, out from right
  led: ["input", "input", "input", "input"], // In from all directions
  and: ["none", "output", "input", "input"], // In from left & down, out from right
  or: ["none", "output", "input", "input"],  // In from left & down, out from right
  not: ["none", "output", "none", "input"], // In from left, out from right
  xor: ["none", "output", "input", "input"], // In from left & down, out from right
  clock: ["none", "output", "none", "none"], // Output from right
  dff: ["none", "output", "input", "input"], // D on left, CLK on down, Q on right
};

// Returns global port type
export function getGlobalPortType(cell: Cell, globalDirIndex: number): PortTypeEnum {
  const { part, rotation } = cell;
  const rotationOffset = rotation / 90;
  const localDirIndex = (globalDirIndex - rotationOffset + 4) % 4;
  return LOCAL_PORTS[part]?.[localDirIndex] || "none";
}

// Updates output pins based on cell logic
export function updateCellLogic(cell: Cell, currentPorts: boolean[]) {
  const { part, rotation, switchOn } = cell;
  const rotationOffset = rotation / 90;

  const localPorts = Array(4).fill(false);
  for (let gd = 0; gd < 4; gd++) {
    const ld = (gd - rotationOffset + 4) % 4;
    localPorts[ld] = currentPorts[gd];
  }

  switch (part) {
    case "power":
      localPorts[1] = true;
      break;

    case "clock":
      localPorts[1] = !!cell.powered;
      break;

    case "switch":
      localPorts[1] = !!(switchOn && localPorts[3]);
      break;

    case "not":
      localPorts[1] = !localPorts[3];
      break;

    case "xor":
      localPorts[1] = localPorts[3] !== localPorts[2];
      break;

    case "dff": {
      const dVal = localPorts[3];
      const clkVal = localPorts[2];
      const prevClkVal = !!cell.prevClk;

      // Rising-edge detection
      const isRisingEdge = clkVal && !prevClkVal;

      if (isRisingEdge) {
        cell.dffState = dVal;
      }
      
      localPorts[1] = !!cell.dffState;
      break;
    }

    case "and":
      localPorts[1] = localPorts[3] && localPorts[2];
      break;

    case "or":
      localPorts[1] = localPorts[3] || localPorts[2];
      break;

    case "wire":
    case "led":
    case "empty":
    default:
      break;
  }

  for (let gd = 0; gd < 4; gd++) {
    const ld = (gd - rotationOffset + 4) % 4;
    const pType = LOCAL_PORTS[part]?.[ld];
    if (pType === "output") {
      currentPorts[gd] = localPorts[ld];
    }
  }
}

export function simulateCircuit(grid: Cell[][]): Cell[][] {
  const height = grid.length;
  if (height === 0) return grid;
  const width = grid[0].length;

  // Clone grid to prevent mutating React state directly
  const localGrid = grid.map((row) => row.map((cell) => ({ ...cell })));

  let portValues: boolean[][][] = Array.from({ length: height }, () =>
    Array.from({ length: width }, () => [false, false, false, false])
  );

  let prevPortValues: boolean[][][];
  const maxSteps = 100;
  let steps = 0;
  let changed = true;

  while (changed && steps < maxSteps) {
    changed = false;
    steps++;

    prevPortValues = JSON.parse(JSON.stringify(portValues));

    // A. Union connected pins inside wire cells
    const numPins = height * width * 4;
    const parent = Array.from({ length: numPins }, (_, i) => i);

    function find(i: number): number {
      if (parent[i] === i) return i;
      parent[i] = find(parent[i]);
      return parent[i];
    }

    function union(i: number, j: number) {
      const rootI = find(i);
      const rootJ = find(j);
      if (rootI !== rootJ) {
        parent[rootI] = rootJ;
      }
    }

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const cell = localGrid[y][x];
        if (cell.part === "wire") {
          const baseId = (y * width + x) * 4;
          union(baseId + 0, baseId + 1);
          union(baseId + 1, baseId + 2);
          union(baseId + 2, baseId + 3);
        }
      }
    }

    // Connect adjacent ports
    const dy = [-1, 0, 1, 0];
    const dx = [0, 1, 0, -1];
    const oppositeDir = [2, 3, 0, 1];

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const cell = localGrid[y][x];
        if (cell.part === "empty") continue;

        for (let d = 0; d < 4; d++) {
          const ny = y + dy[d];
          const nx = x + dx[d];

          if (ny >= 0 && ny < height && nx >= 0 && nx < width) {
            const neighbor = localGrid[ny][nx];
            if (neighbor.part === "empty") continue;

            const oppD = oppositeDir[d];
            const pType1 = getGlobalPortType(cell, d);
            const pType2 = getGlobalPortType(neighbor, oppD);

            if (pType1 !== "none" && pType2 !== "none") {
              const id1 = (y * width + x) * 4 + d;
              const id2 = (ny * width + nx) * 4 + oppD;
              union(id1, id2);
            }
          }
        }
      }
    }

    // Determine signal values
    const netValues = new Map<number, boolean>();

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const cell = localGrid[y][x];
        if (cell.part === "empty") continue;

        for (let d = 0; d < 4; d++) {
          const pType = getGlobalPortType(cell, d);
          const id = (y * width + x) * 4 + d;
          const root = find(id);

          let isSource = false;
          if (cell.part === "power" && pType === "output") {
            isSource = true;
          } else if (cell.part === "clock" && pType === "output" && cell.powered) {
            isSource = true;
          } else if (pType === "output" && prevPortValues[y][x][d]) {
            isSource = true;
          }

          if (isSource) {
            netValues.set(root, true);
          }
        }
      }
    }

    // Write back net values to ports
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const cell = localGrid[y][x];
        if (cell.part === "empty") continue;

        for (let d = 0; d < 4; d++) {
          const id = (y * width + x) * 4 + d;
          const root = find(id);
          const val = netValues.get(root) || false;
          portValues[y][x][d] = val;
        }
      }
    }

    // B. Update outputs based on cell logic
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const cell = localGrid[y][x];
        if (cell.part === "empty") continue;

        updateCellLogic(cell, portValues[y][x]);
      }
    }

    // Change detection
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        for (let d = 0; d < 4; d++) {
          if (portValues[y][x][d] !== prevPortValues[y][x][d]) {
            changed = true;
            break;
          }
        }
        if (changed) break;
      }
      if (changed) break;
    }
  }

  // Apply to next grid states
  const nextGrid = localGrid.map((row, y) =>
    row.map((cell, x) => {
      if (cell.part === "empty") {
        return { ...cell, powered: false };
      }

      const powered = portValues[y][x].some((v) => v);
      
      let nextPrevClk = cell.prevClk;
      if (cell.part === "dff") {
        const rotationOffset = (cell.rotation || 0) / 90;
        const clkGd = (2 + rotationOffset) % 4;
        nextPrevClk = portValues[y][x][clkGd];
      }

      return {
        ...cell,
        powered,
        dffState: cell.dffState,
        prevClk: nextPrevClk,
      };
    })
  );

  return nextGrid;
}
