import { useState, useEffect } from "react";
import type { Cell, PartType } from "./types/game";
import { stages } from "./utils/stages";
import { simulateCircuit } from "./utils/simulator";
import { PartPalette } from "./components/PartPalette";
import { GridBoard } from "./components/GridBoard";
import { Sidebar } from "./components/Sidebar";
import { ClearModal } from "./components/ClearModal";
import { InstructionHelp } from "./components/InstructionHelp";
import { SolutionModal } from "./components/SolutionModal";
import { HelpCircle } from "lucide-react";

function App() {
  const [stageIndex, setStageIndex] = useState<number>(0);
  const currentStage = stages[stageIndex];

  // Game States
  const [grid, setGrid] = useState<Cell[][]>([]);
  const [selectedPart, setSelectedPart] = useState<PartType | "delete">("wire");
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [isClear, setIsClear] = useState<boolean>(false);
  const [isChildMode, setIsChildMode] = useState<boolean>(false);
  
  // Modals / Overlays
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);
  const [isClearModalOpen, setIsClearModalOpen] = useState<boolean>(false);
  const [isSolutionOpen, setIsSolutionOpen] = useState<boolean>(false);

  // ステージロード時の初期化
  useEffect(() => {
    loadStage(stageIndex);
  }, [stageIndex]);

  // シミュレーション中の周期実行 (クロックトグルと発振・DFF更新のため)
  useEffect(() => {
    if (!isSimulating || isClear) return;

    const interval = setInterval(() => {
      setGrid((prevGrid) => {
        // 1. まず盤面内のクロック部品の powered 状態をトグル反転させる
        let nextGrid = prevGrid.map((row) =>
          row.map((cell) => {
            if (cell.part === "clock") {
              return { ...cell, powered: !cell.powered };
            }
            return { ...cell };
          })
        );

        // 2. 回路シミュレーションを実行する
        const simulated = simulateCircuit(nextGrid);

        // 3. クリア判定
        let allLedsOn = false;
        if (currentStage.goal.type === "logic_verify" && currentStage.goal.verify) {
          // 論理検証用: 接続グリッド全体をテスト関数に渡す
          allLedsOn = currentStage.goal.verify(nextGrid);
        } else {
          // 単純なLED点灯判定用
          const goalPositions = currentStage.goal.positions || [];
          allLedsOn = goalPositions.every((pos) => {
            const cell = simulated[pos.y]?.[pos.x];
            return cell && cell.part === "led" && cell.powered;
          });
        }

        if (allLedsOn) {
          setIsClear(true);
          setIsClearModalOpen(true);
          clearInterval(interval);
        }

        return simulated;
      });
    }, 500); // 0.5秒ごとに1クロックパルスを進行

    return () => clearInterval(interval);
  }, [isSimulating, isClear, currentStage]);

  const loadStage = (index: number) => {
    const stage = stages[index];
    if (!stage) return;
    
    // グリッドをディープコピーして初期化
    const initialGridCopy = stage.initialGrid.map((row) =>
      row.map((cell) => ({
        ...cell,
        dffState: false, // DFFの状態もリセット
        prevClk: false,
      }))
    );
    
    setGrid(initialGridCopy);
    setIsSimulating(false);
    setIsClear(false);
    setIsClearModalOpen(false);
  };

  // 一回限りの静的シミュレーション実行 (スイッチクリック時の即時同期更新用)
  const runSimulation = (currentGrid: Cell[][]) => {
    const simulated = simulateCircuit(currentGrid);
    setGrid(simulated);

    // クリア判定
    let allLedsOn = false;
    if (currentStage.goal.type === "logic_verify" && currentStage.goal.verify) {
      allLedsOn = currentStage.goal.verify(currentGrid);
    } else {
      const goalPositions = currentStage.goal.positions || [];
      allLedsOn = goalPositions.every((pos) => {
        const cell = simulated[pos.y]?.[pos.x];
        return cell && cell.part === "led" && cell.powered;
      });
    }

    if (allLedsOn) {
      setIsClear(true);
      setIsClearModalOpen(true);
    }
  };

  // シミュレーション開始
  const handleRunSimulation = () => {
    // 開始時にすべてのDFFの内部状態とクロックをクリア
    const initializedGrid = grid.map((row) =>
      row.map((cell) => ({
        ...cell,
        dffState: false,
        prevClk: false,
        powered: cell.part === "power", // 電源のみONからスタート
      }))
    );

    setIsSimulating(true);
    runSimulation(initializedGrid);
  };

  // シミュレーション停止 (編集モードへ戻る)
  const handleStopSimulation = () => {
    setIsSimulating(false);
    setIsClear(false);
    
    // すべてのセルの通電状態 (powered) を false にリセットする (スイッチのON/OFF状態やDFFの記憶状態は維持)
    setGrid((prevGrid) =>
      prevGrid.map((row) =>
        row.map((cell) => ({
          ...cell,
          powered: false,
        }))
      )
    );
  };

  // 盤面を現在のステージの初期状態に戻す
  const handleResetGrid = () => {
    loadStage(stageIndex);
  };

  // セルクリック時の処理
  const handleCellClick = (x: number, y: number) => {
    const cell = grid[y][x];
    if (cell.isFixed) return; // 初期固定部品は変更不可

    const nextGrid = grid.map((row) => row.map((c) => ({ ...c })));

    if (selectedPart === "delete") {
      nextGrid[y][x] = {
        part: "empty",
        rotation: 0,
        powered: false,
      };
    } else if (cell.part === "empty") {
      nextGrid[y][x] = {
        part: selectedPart,
        rotation: 0,
        powered: false,
        ...(selectedPart === "switch" ? { switchOn: false } : {}),
      };
    } else {
      nextGrid[y][x].rotation = (cell.rotation + 90) % 360;
    }

    setGrid(nextGrid);
    
    // 部品配置や回転を行ったらシミュレーションは停止状態に戻す
    if (isSimulating) {
      setIsSimulating(false);
      setIsClear(false);
    }
  };

  // セル右クリック時の処理 (部品の簡単削除)
  const handleCellRightClick = (x: number, y: number) => {
    const cell = grid[y][x];
    if (cell.isFixed) return;

    const nextGrid = grid.map((row) => row.map((c) => ({ ...c })));
    nextGrid[y][x] = {
      part: "empty",
      rotation: 0,
      powered: false,
    };
    setGrid(nextGrid);

    if (isSimulating) {
      setIsSimulating(false);
      setIsClear(false);
    }
  };

  // 実行中スイッチクリック時の状態切り替え
  const handleToggleSwitch = (x: number, y: number) => {
    const cell = grid[y][x];
    if (cell.part !== "switch") return;

    const nextGrid = grid.map((row, rY) =>
      row.map((c, rX) => {
        if (rY === y && rX === x) {
          return { ...c, switchOn: !c.switchOn };
        }
        return { ...c };
      })
    );

    // スイッチの状態を切り替えたら、その場で即時にシミュレーションを再実行
    runSimulation(nextGrid);
  };

  // 次のステージへ進む
  const handleNextStage = () => {
    if (stageIndex < stages.length - 1) {
      setStageIndex((prev) => prev + 1);
    }
  };

  // 最初のステージからやり直す
  const handleRestartGame = () => {
    setStageIndex(0);
  };

  return (
    <>
      {/* App Header */}
      <header className="app-header">
        <div className="logo-container">
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "6px",
              background: "linear-gradient(135deg, #fbbf24 0%, #ec4899 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: "0.85rem",
              color: "var(--bg-primary)",
            }}
          >
            ⚡
          </div>
          <span className="logo-text">Circuit Puzzle Lab</span>
        </div>

        {/* Global Control Toggles */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {/* Stage Quick Selector */}
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
              {isChildMode ? "ステージ:" : "ステージ選択:"}
            </span>
            <select
              value={stageIndex}
              onChange={(e) => setStageIndex(Number(e.target.value))}
              disabled={isSimulating}
              style={{
                background: "var(--bg-tertiary)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "8px",
                padding: "4px 8px",
                color: "var(--text-primary)",
                fontSize: "0.75rem",
                outline: "none",
                cursor: "pointer",
              }}
            >
              {stages.map((stg, idx) => (
                <option key={stg.id} value={idx}>
                  No.{stg.id} - {isChildMode ? stg.kanaTitle : stg.title}
                </option>
              ))}
            </select>
          </div>

          {/* Quick Help Button */}
          <button
            onClick={() => setIsHelpOpen(true)}
            style={{
              background: "none",
              border: "none",
              color: "var(--text-secondary)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              fontSize: "0.8rem",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
          >
            <HelpCircle size={16} />
            <span>{isChildMode ? "せつめい" : "遊び方"}</span>
          </button>
        </div>
      </header>

      {/* Main Game Screen */}
      <main className="app-main">
        {/* Left Sidebar: Components Palette */}
        <PartPalette
          availableParts={currentStage.availableParts}
          selectedPart={selectedPart}
          onSelectPart={setSelectedPart}
          isChildMode={isChildMode}
        />

        {/* Center Canvas: Grid Board */}
        {grid.length > 0 && (
          <GridBoard
            grid={grid}
            selectedPart={selectedPart}
            onCellClick={handleCellClick}
            onCellRightClick={handleCellRightClick}
            onToggleSwitch={handleToggleSwitch}
            isSimulating={isSimulating}
          />
        )}

        {/* Right Sidebar: Stage Info & Controls */}
        <Sidebar
          currentStage={currentStage}
          isSimulating={isSimulating}
          onRunSimulation={handleRunSimulation}
          onStopSimulation={handleStopSimulation}
          onResetGrid={handleResetGrid}
          isClear={isClear}
          isChildMode={isChildMode}
          onToggleChildMode={() => setIsChildMode(!isChildMode)}
          onOpenHelp={() => setIsHelpOpen(true)}
          onOpenSolution={() => setIsSolutionOpen(true)}
        />
      </main>

      {/* Help / Encyclopedia Overlay Modal */}
      <InstructionHelp
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
        isChildMode={isChildMode}
      />

      {/* Stage Clear Success Overlay Modal */}
      <ClearModal
        isOpen={isClearModalOpen}
        stageId={currentStage.id}
        isLastStage={stageIndex === stages.length - 1}
        onNextStage={handleNextStage}
        onRetry={handleRestartGame}
        isChildMode={isChildMode}
      />

      {/* Solution Modal */}
      <SolutionModal
        isOpen={isSolutionOpen}
        onClose={() => setIsSolutionOpen(false)}
        stage={currentStage}
        isChildMode={isChildMode}
      />
    </>
  );
}

export default App;
