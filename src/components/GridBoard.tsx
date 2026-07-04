import React from "react";
import type { Cell, PartType } from "../types/game";
import { getGlobalPortType } from "../utils/simulator";

interface GridBoardProps {
  grid: Cell[][];
  selectedPart: PartType | "delete";
  onCellClick: (x: number, y: number) => void;
  onCellRightClick: (x: number, y: number) => void;
  onToggleSwitch: (x: number, y: number) => void;
  isSimulating: boolean;
}

export const GridBoard: React.FC<GridBoardProps> = ({
  grid,
  selectedPart,
  onCellClick,
  onCellRightClick,
  onToggleSwitch,
  isSimulating,
}) => {
  const height = grid.length;
  const width = grid[0]?.length || 0;

  // 電線(wire)の接続方向を判定する
  const getWireConnections = (x: number, y: number): boolean[] => {
    const connections = [false, false, false, false]; // up, right, down, left
    const dy = [-1, 0, 1, 0];
    const dx = [0, 1, 0, -1];
    const oppositeDir = [2, 3, 0, 1];

    const currentCell = grid[y][x];
    if (currentCell.part !== "wire") return connections;

    for (let d = 0; d < 4; d++) {
      const ny = y + dy[d];
      const nx = x + dx[d];

      if (ny >= 0 && ny < height && nx >= 0 && nx < width) {
        const neighbor = grid[ny][nx];
        if (neighbor.part !== "empty") {
          const pType1 = getGlobalPortType(currentCell, d);
          const pType2 = getGlobalPortType(neighbor, oppositeDir[d]);
          // 双方が接続可能なピンを持つ場合
          if (pType1 !== "none" && pType2 !== "none") {
            connections[d] = true;
          }
        }
      }
    }
    return connections;
  };

  const handleContextMenu = (e: React.MouseEvent, x: number, y: number) => {
    e.preventDefault();
    onCellRightClick(x, y);
  };

  // 各パーツのSVGグラフィックを描画
  const renderCellGraphic = (cell: Cell, x: number, y: number) => {
    const { part, rotation, powered, switchOn, isFixed, dffState } = cell;
    const isWireActive = powered;

    // 回転角のCSS
    const transformStyle = {
      transform: `rotate(${rotation}deg)`,
      transformOrigin: "center",
      transition: "transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
    };

    // 固定部品の四隅ビス描画
    const rivets = isFixed && (
      <>
        <circle cx="6" cy="6" r="2.5" fill="#4b5563" stroke="#111827" strokeWidth="0.8" />
        <circle cx="58" cy="6" r="2.5" fill="#4b5563" stroke="#111827" strokeWidth="0.8" />
        <circle cx="6" cy="58" r="2.5" fill="#4b5563" stroke="#111827" strokeWidth="0.8" />
        <circle cx="58" cy="58" r="2.5" fill="#4b5563" stroke="#111827" strokeWidth="0.8" />
      </>
    );

    switch (part) {
      case "power":
        return (
          <g style={transformStyle}>
            {/* 電池ベースボディ */}
            <rect x="14" y="18" width="36" height="28" rx="6" fill="#1e293b" stroke={powered ? "var(--color-power)" : "#475569"} strokeWidth="2.5" />
            {/* 電池のプラス極 */}
            <rect x="50" y="26" width="4" height="12" rx="2" fill={powered ? "var(--color-power)" : "#475569"} />
            {/* 電源マーク / イナズマ */}
            <path
              d="M34 23 L26 33 L32 33 L30 41 L38 31 L32 31 Z"
              fill={powered ? "var(--color-power)" : "#64748b"}
              style={{
                filter: powered ? "drop-shadow(0 0 4px var(--color-power-glow))" : "none",
              }}
            />
            {/* 出力方向を示すインジケータ */}
            <path d="M56 32 L51 28 L51 36 Z" fill={powered ? "var(--color-power)" : "#475569"} />
            {rivets}
          </g>
        );

      case "wire": {
        const conns = getWireConnections(x, y);
        const strokeColor = isWireActive ? "var(--color-wire-active)" : "var(--color-wire-inactive)";
        const glowFilter = isWireActive ? "drop-shadow(0 0 6px var(--color-wire-active-glow))" : "none";

        return (
          <g>
            {/* 背景のワイヤライン (太め) */}
            <circle cx="32" cy="32" r="4.5" fill={strokeColor} style={{ filter: glowFilter }} />
            {conns[0] && <line x1="32" y1="32" x2="32" y2="0" stroke={strokeColor} strokeWidth="6" strokeLinecap="round" style={{ filter: glowFilter }} />}
            {conns[1] && <line x1="32" y1="32" x2="64" y2="32" stroke={strokeColor} strokeWidth="6" strokeLinecap="round" style={{ filter: glowFilter }} />}
            {conns[2] && <line x1="32" y1="32" x2="32" y2="64" stroke={strokeColor} strokeWidth="6" strokeLinecap="round" style={{ filter: glowFilter }} />}
            {conns[3] && <line x1="32" y1="32" x2="0" y2="32" stroke={strokeColor} strokeWidth="6" strokeLinecap="round" style={{ filter: glowFilter }} />}

            {/* 通電時のパルス光エフェクト */}
            {isWireActive && (
              <>
                <circle cx="32" cy="32" r="2.5" fill="#ffffff" />
                {conns[0] && <line x1="32" y1="32" x2="32" y2="0" stroke="#ffffff" strokeWidth="2.5" className="signal-flow-line" style={{ strokeDasharray: "4, 4" }} />}
                {conns[1] && <line x1="32" y1="32" x2="64" y2="32" stroke="#ffffff" strokeWidth="2.5" className="signal-flow-line" style={{ strokeDasharray: "4, 4" }} />}
                {conns[2] && <line x1="32" y1="32" x2="32" y2="64" stroke="#ffffff" strokeWidth="2.5" className="signal-flow-line" style={{ strokeDasharray: "4, 4" }} />}
                {conns[3] && <line x1="32" y1="32" x2="0" y2="32" stroke="#ffffff" strokeWidth="2.5" className="signal-flow-line" style={{ strokeDasharray: "4, 4" }} />}
              </>
            )}
            {rivets}
          </g>
        );
      }

      case "switch": {
        const strokeColor = switchOn ? "var(--color-switch-on)" : "#475569";
        const glowFilter = (switchOn && powered) ? "drop-shadow(0 0 6px var(--color-switch-on-glow))" : "none";

        return (
          <g style={transformStyle}>
            {/* スイッチのベース端子 */}
            <circle cx="16" cy="32" r="4.5" fill="#1e293b" stroke={strokeColor} strokeWidth="2" />
            <circle cx="48" cy="32" r="4.5" fill="#1e293b" stroke={strokeColor} strokeWidth="2" />
            {/* リード線 */}
            <line x1="0" y1="32" x2="12" y2="32" stroke={powered ? "var(--color-wire-active)" : "#475569"} strokeWidth="3.5" />
            <line x1="52" y1="32" x2="64" y2="32" stroke={(switchOn && powered) ? "var(--color-wire-active)" : "#475569"} strokeWidth="3.5" />

            {/* スイッチのアーム */}
            {switchOn ? (
              // 閉じた状態 (ON)
              <line
                x1="16"
                y1="32"
                x2="48"
                y2="32"
                stroke="var(--color-switch-on)"
                strokeWidth="4"
                strokeLinecap="round"
                style={{ filter: glowFilter }}
              />
            ) : (
              // 開いた状態 (OFF)
              <line
                x1="16"
                y1="32"
                x2="44"
                y2="14"
                stroke="#64748b"
                strokeWidth="4"
                strokeLinecap="round"
              />
            )}
            {rivets}
          </g>
        );
      }

      case "led": {
        const glowFilter = powered ? "drop-shadow(0 0 12px var(--color-led-on-glow)) drop-shadow(0 0 4px var(--color-led-on))" : "none";
        return (
          <g>
            {/* LEDのリード線 (全方向対応の十字) */}
            <line x1="32" y1="0" x2="32" y2="64" stroke={powered ? "var(--color-wire-active)" : "#475569"} strokeWidth="3" />
            <line x1="0" y1="32" x2="64" y2="32" stroke={powered ? "var(--color-wire-active)" : "#475569"} strokeWidth="3" />

            {/* LEDの外枠ソケット */}
            <circle cx="32" cy="32" r="18" fill="#1e293b" stroke={powered ? "var(--color-led-on)" : "#475569"} strokeWidth="2.5" />
            {/* LED発光ドーム */}
            <circle
              cx="32"
              cy="32"
              r="12"
              fill={powered ? "var(--color-led-on)" : "var(--color-led-off)"}
              style={{ filter: glowFilter }}
            />
            {/* 光沢効果 */}
            <circle cx="28" cy="28" r="4" fill="#ffffff" opacity={powered ? 0.6 : 0.15} />
            {rivets}
          </g>
        );
      }

      case "and": {
        const strokeColor = powered ? "var(--color-and)" : "#475569";
        const glowFilter = powered ? "drop-shadow(0 0 8px var(--color-and-glow))" : "none";

        return (
          <g style={transformStyle}>
            {/* 入力・出力リード */}
            <line x1="0" y1="32" x2="16" y2="32" stroke={getGlobalPortType(cell, 3) === "input" && cell.powered ? "var(--color-wire-active)" : "#475569"} strokeWidth="3" />
            <line x1="32" y1="64" x2="32" y2="44" stroke={getGlobalPortType(cell, 2) === "input" && cell.powered ? "var(--color-wire-active)" : "#475569"} strokeWidth="3" />
            <line x1="48" y1="32" x2="64" y2="32" stroke={powered ? "var(--color-wire-active)" : "#475569"} strokeWidth="3" />

            {/* ANDゲートのD型ボディ */}
            <path
              d="M 16 16 L 32 16 A 16 16 0 0 1 48 32 A 16 16 0 0 1 32 48 L 16 48 Z"
              fill="#111827"
              stroke={strokeColor}
              strokeWidth="2.5"
              style={{ filter: glowFilter }}
            />
            {/* シンボルマーク */}
            <text x="28" y="36" fill={strokeColor} fontSize="11" fontWeight="800" textAnchor="middle" style={{ letterSpacing: "-0.5px" }}>AND</text>
            {rivets}
          </g>
        );
      }

      case "or": {
        const strokeColor = powered ? "var(--color-or)" : "#475569";
        const glowFilter = powered ? "drop-shadow(0 0 8px var(--color-or-glow))" : "none";

        return (
          <g style={transformStyle}>
            {/* 入力・出力リード */}
            <line x1="0" y1="32" x2="16" y2="32" stroke={getGlobalPortType(cell, 3) === "input" && cell.powered ? "var(--color-wire-active)" : "#475569"} strokeWidth="3" />
            <line x1="32" y1="64" x2="32" y2="44" stroke={getGlobalPortType(cell, 2) === "input" && cell.powered ? "var(--color-wire-active)" : "#475569"} strokeWidth="3" />
            <line x1="48" y1="32" x2="64" y2="32" stroke={powered ? "var(--color-wire-active)" : "#475569"} strokeWidth="3" />

            {/* ORゲートの尖ったボディ */}
            <path
              d="M 16 16 Q 24 32 16 48 C 24 48 38 46 48 32 C 38 18 24 16 16 16 Z"
              fill="#111827"
              stroke={strokeColor}
              strokeWidth="2.5"
              style={{ filter: glowFilter }}
            />
            <text x="28" y="36" fill={strokeColor} fontSize="11" fontWeight="800" textAnchor="middle">OR</text>
            {rivets}
          </g>
        );
      }

      case "not": {
        const strokeColor = powered ? "var(--color-not)" : "#475569";
        const glowFilter = powered ? "drop-shadow(0 0 8px var(--color-not-glow))" : "none";

        return (
          <g style={transformStyle}>
            {/* 入力・出力リード */}
            <line x1="0" y1="32" x2="18" y2="32" stroke={getGlobalPortType(cell, 3) === "input" && cell.powered ? "var(--color-wire-active)" : "#475569"} strokeWidth="3" />
            <line x1="48" y1="32" x2="64" y2="32" stroke={powered ? "var(--color-wire-active)" : "#475569"} strokeWidth="3" />

            {/* NOTゲートの三角形 */}
            <path
              d="M 18 18 L 38 32 L 18 46 Z"
              fill="#111827"
              stroke={strokeColor}
              strokeWidth="2.5"
              style={{ filter: glowFilter }}
            />
            {/* 反転の丸 */}
            <circle cx="43" cy="32" r="4.5" fill="#111827" stroke={strokeColor} strokeWidth="2.5" style={{ filter: glowFilter }} />
            {rivets}
          </g>
        );
      }

      // [NEW] 新規パーツのSVGレンダラー

      case "xor": {
        const strokeColor = powered ? "var(--color-or)" : "#475569";
        const glowFilter = powered ? "drop-shadow(0 0 8px var(--color-or-glow))" : "none";

        return (
          <g style={transformStyle}>
            {/* 入力・出力リード */}
            <line x1="0" y1="32" x2="16" y2="32" stroke={getGlobalPortType(cell, 3) === "input" && cell.powered ? "var(--color-wire-active)" : "#475569"} strokeWidth="3" />
            <line x1="32" y1="64" x2="32" y2="44" stroke={getGlobalPortType(cell, 2) === "input" && cell.powered ? "var(--color-wire-active)" : "#475569"} strokeWidth="3" />
            <line x1="48" y1="32" x2="64" y2="32" stroke={powered ? "var(--color-wire-active)" : "#475569"} strokeWidth="3" />

            {/* 二重線の後部曲線 */}
            <path d="M 8 16 Q 16 32 8 48" stroke={strokeColor} fill="none" strokeWidth="2.5" style={{ filter: glowFilter }} />

            {/* ORメインボディ */}
            <path
              d="M 16 16 Q 24 32 16 48 C 24 48 38 46 48 32 C 38 18 24 16 16 16 Z"
              fill="#111827"
              stroke={strokeColor}
              strokeWidth="2.5"
              style={{ filter: glowFilter }}
            />
            <text x="30" y="36" fill={strokeColor} fontSize="9" fontWeight="800" textAnchor="middle">XOR</text>
            {rivets}
          </g>
        );
      }

      case "clock": {
        const pulseColor = powered ? "var(--color-power)" : "#475569";
        const glowFilter = powered ? "drop-shadow(0 0 8px var(--color-power-glow))" : "none";

        return (
          <g style={transformStyle}>
            {/* クロックボディ */}
            <rect x="14" y="16" width="36" height="32" rx="6" fill="#1e293b" stroke={pulseColor} strokeWidth="2.5" style={{ filter: glowFilter }} />
            {/* パルス波マーク ┌┐|_ */}
            <path
              d="M 20 36 L 26 36 L 26 26 L 34 26 L 34 36 L 40 36"
              fill="none"
              stroke={pulseColor}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ filter: glowFilter }}
            />
            {/* 出力方向 */}
            <path d="M 56 32 L 51 28 L 51 36 Z" fill={powered ? "var(--color-power)" : "#475569"} />
            <line x1="50" y1="32" x2="64" y2="32" stroke={powered ? "var(--color-wire-active)" : "#475569"} strokeWidth="3" />
            {rivets}
          </g>
        );
      }

      case "dff": {
        const strokeColor = powered ? "#818cf8" : "#475569";
        const stateColor = dffState ? "var(--color-led-on)" : "#374151";
        const stateGlow = dffState ? "drop-shadow(0 0 8px var(--color-led-on-glow))" : "none";

        return (
          <g style={transformStyle}>
            {/* 入力・出力リード */}
            <line x1="0" y1="32" x2="14" y2="32" stroke={getGlobalPortType(cell, 3) === "input" && cell.powered ? "var(--color-wire-active)" : "#475569"} strokeWidth="3" />
            <line x1="32" y1="64" x2="32" y2="50" stroke={getGlobalPortType(cell, 2) === "input" && cell.powered ? "var(--color-wire-active)" : "#475569"} strokeWidth="3" />
            <line x1="50" y1="32" x2="64" y2="32" stroke={powered ? "var(--color-wire-active)" : "#475569"} strokeWidth="3" />

            {/* DFF矩形ボディ */}
            <rect x="14" y="14" width="36" height="36" rx="6" fill="#111827" stroke={strokeColor} strokeWidth="2.5" />

            {/* クロックのエッジトリガ三角マーク > */}
            <path d="M 28 50 L 32 44 L 36 50" fill="none" stroke={strokeColor} strokeWidth="2" />

            {/* ラベル */}
            <text x="20" y="26" fill={strokeColor} fontSize="8" fontWeight="800">D</text>
            <text x="44" y="26" fill={strokeColor} fontSize="8" fontWeight="800" textAnchor="end">Q</text>
            <text x="32" y="38" fill={strokeColor} fontSize="6" fontWeight="800" textAnchor="middle">CLK</text>

            {/* 内部記憶状態LED */}
            <circle cx="32" cy="23" r="4.5" fill={stateColor} style={{ filter: stateGlow }} />
            {rivets}
          </g>
        );
      }

      default:
        return null;
    }
  };

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        background: "var(--bg-primary)",
        position: "relative",
        overflow: "auto",
      }}
      className="grid-bg-dots"
    >
      {/* 盤面グリッドコンテナ */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${width}, var(--cell-size))`,
          gridTemplateRows: `repeat(${height}, var(--cell-size))`,
          gap: "2px",
          background: "var(--bg-tertiary)",
          padding: "6px",
          borderRadius: "16px",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          boxShadow: "0 20px 50px rgba(0,0,0,0.5), 0 0 30px rgba(99,102,241,0.05)",
        }}
      >
        {grid.map((row, y) =>
          row.map((cell, x) => {
            const isClickable = !cell.isFixed;
            const isSwitch = cell.part === "switch";

            return (
              <div
                key={`${x}-${y}`}
                onClick={() => {
                  // シミュレーション実行中かつスイッチならトグル可能
                  if (isSimulating && isSwitch) {
                    onToggleSwitch(x, y);
                  } else {
                    onCellClick(x, y);
                  }
                }}
                onContextMenu={(e) => handleContextMenu(e, x, y)}
                style={{
                  width: "var(--cell-size)",
                  height: "var(--cell-size)",
                  background: cell.part === "empty" ? "var(--bg-secondary)" : "var(--bg-secondary)",
                  border: "1px solid rgba(255, 255, 255, 0.03)",
                  cursor: isSimulating ? (isSwitch ? "pointer" : "not-allowed") : (isClickable ? "pointer" : "default"),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  transition: "all 0.15s ease",
                  userSelect: "none",
                }}
                className={isClickable && !isSimulating ? "cell-hover" : ""}
              >
                {/* プレビュー表示用オーバーレイ */}
                {selectedPart !== "empty" && cell.part === "empty" && !isSimulating && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      opacity: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      color: selectedPart === "delete" ? "#ef4444" : "var(--color-wire-active)",
                      background: selectedPart === "delete" ? "rgba(239, 68, 68, 0.1)" : "rgba(251, 191, 36, 0.05)",
                      transition: "opacity 0.15s ease",
                    }}
                    className="cell-preview"
                  >
                    {selectedPart === "delete" ? "✖" : "+"}
                  </div>
                )}

                {/* SVGパーツ描画 */}
                {cell.part !== "empty" && (
                  <svg
                    width="64"
                    height="64"
                    viewBox="0 0 64 64"
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "block",
                    }}
                  >
                    {renderCellGraphic(cell, x, y)}
                  </svg>
                )}

                {/* 入出力ラベルバッジ (A/B/C/Y/Z/CLK など) */}
                {cell.label && (
                  <div
                    style={{
                      position: "absolute",
                      top: "2px",
                      left: "2px",
                      background: cell.part === "led"
                        ? "rgba(16, 185, 129, 0.9)"
                        : cell.part === "clock"
                        ? "rgba(139, 92, 246, 0.9)"
                        : "rgba(251, 191, 36, 0.9)",
                      color: "#000",
                      fontSize: "0.55rem",
                      fontWeight: 800,
                      padding: "1px 4px",
                      borderRadius: "4px",
                      lineHeight: 1.3,
                      zIndex: 10,
                      letterSpacing: "0.02em",
                      pointerEvents: "none",
                      fontFamily: "monospace",
                    }}
                  >
                    {cell.label}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* CSSのホバー・プレビュー用追加スタイル */}
      <style dangerouslySetInnerHTML={{ __html: `
        .cell-hover:hover {
          background: var(--bg-tertiary) !important;
          box-shadow: inset 0 0 8px rgba(255, 255, 255, 0.04);
        }
        .cell-hover:hover .cell-preview {
          opacity: 1 !important;
        }
      ` }} />
    </div>
  );
};
