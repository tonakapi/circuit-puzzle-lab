import React, { useState } from "react";
import type { Stage } from "../types/game";
import { Play, Square, RotateCcw, Lightbulb, CheckCircle2, AlertCircle, BookOpen } from "lucide-react";

interface SidebarProps {
  currentStage: Stage;
  isSimulating: boolean;
  onRunSimulation: () => void;
  onStopSimulation: () => void;
  onResetGrid: () => void;
  isClear: boolean;
  isChildMode: boolean;
  onToggleChildMode: () => void;
  onOpenHelp: () => void;
  onOpenSolution: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentStage,
  isSimulating,
  onRunSimulation,
  onStopSimulation,
  onResetGrid,
  isClear,
  isChildMode,
  onToggleChildMode,
  onOpenHelp,
  onOpenSolution,
}) => {
  const [hintIndex, setHintIndex] = useState<number>(-1);

  const handleShowHint = () => {
    if (hintIndex < currentStage.hint.length - 1) {
      setHintIndex((prev) => prev + 1);
    } else {
      // 最後のヒントまで表示されたら最初に戻すか、そのままにする
      setHintIndex(0);
    }
  };

  const handleResetHint = () => {
    setHintIndex(-1);
  };

  return (
    <div
      className="panel"
      style={{
        width: "320px",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "20px",
        gap: "20px",
        borderLeft: "1px solid rgba(255, 255, 255, 0.08)",
        overflowY: "auto",
      }}
    >
      {/* Header and Child Mode Switch */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          paddingBottom: "12px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: "0.75rem", color: "var(--color-wire-active)", fontWeight: 700, letterSpacing: "0.05em" }}>
            STAGE {currentStage.id}
          </span>
          <h1 style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--text-primary)" }}>
            {isChildMode ? currentStage.kanaTitle : currentStage.title}
          </h1>
        </div>

        {/* Toggle Mode */}
        <button
          onClick={onToggleChildMode}
          style={{
            background: isChildMode ? "rgba(251, 191, 36, 0.15)" : "var(--bg-tertiary)",
            border: `1px solid ${isChildMode ? "var(--color-wire-active)" : "rgba(255, 255, 255, 0.08)"}`,
            borderRadius: "8px",
            padding: "4px 8px",
            fontSize: "0.7rem",
            fontWeight: 700,
            cursor: "pointer",
            color: isChildMode ? "var(--color-wire-active)" : "var(--text-secondary)",
            transition: "all 0.2s ease",
          }}
        >
          {isChildMode ? "ひらがな ON" : "ひらがな OFF"}
        </button>
      </div>

      {/* Description */}
      <div style={{ background: "rgba(255, 255, 255, 0.01)", padding: "12px", borderRadius: "10px", border: "1px solid rgba(255, 255, 255, 0.03)" }}>
        <h3 style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--text-secondary)", marginBottom: "4px" }}>
          {isChildMode ? "クリアのじょうけん" : "クリア条件"}
        </h3>
        <p style={{ fontSize: "0.85rem", lineHeight: "1.4", color: "var(--text-primary)" }}>
          {isChildMode ? currentStage.kanaDescription : currentStage.description}
        </p>
      </div>

      {/* Execution Buttons */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {isSimulating ? (
          <button className="btn btn-danger" onClick={onStopSimulation}>
            <Square size={16} fill="white" />
            <span>{isChildMode ? "へんしゅうにもどる" : "編集に戻る"}</span>
          </button>
        ) : (
          <button className="btn btn-success" onClick={onRunSimulation}>
            <Play size={16} fill="white" />
            <span>{isChildMode ? "じっこう（でんきをながす）" : "じっこう (電気を流す)"}</span>
          </button>
        )}

        <div style={{ display: "flex", gap: "10px" }}>
          <button
            className="btn btn-secondary"
            onClick={() => {
              onResetGrid();
              handleResetHint();
            }}
            disabled={isSimulating}
            style={{ flex: 1, padding: "8px" }}
          >
            <RotateCcw size={14} />
            <span style={{ fontSize: "0.75rem" }}>{isChildMode ? "やりなおす" : "やり直す"}</span>
          </button>

          <button
            className="btn btn-secondary"
            onClick={onOpenHelp}
            style={{ flex: 1, padding: "8px" }}
          >
            <BookOpen size={14} />
            <span style={{ fontSize: "0.75rem" }}>{isChildMode ? "ずかん" : "部品図鑑"}</span>
          </button>
        </div>
      </div>

      {/* Hints Section */}
      <div
        style={{
          marginTop: "10px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
          paddingTop: "16px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.85rem", fontWeight: 700 }}>
            <Lightbulb size={16} color="var(--color-wire-active)" />
            <span>{isChildMode ? "ヒント" : "ヒント"}</span>
          </div>
          {hintIndex >= 0 && (
            <button
              onClick={handleResetHint}
              style={{
                background: "none",
                border: "none",
                color: "var(--text-muted)",
                fontSize: "0.7rem",
                cursor: "pointer",
                textDecoration: "underline",
              }}
            >
              {isChildMode ? "とじる" : "閉じる"}
            </button>
          )}
        </div>

        {hintIndex === -1 ? (
          <button
            className="btn btn-secondary"
            onClick={handleShowHint}
            style={{
              padding: "10px",
              fontSize: "0.8rem",
              width: "100%",
              justifyContent: "center",
            }}
          >
            {isChildMode ? "ヒントをみる" : "ヒントを見る"}
          </button>
        ) : (
          <div
            style={{
              background: "rgba(251, 191, 36, 0.05)",
              border: "1px solid rgba(251, 191, 36, 0.2)",
              borderRadius: "10px",
              padding: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <p style={{ fontSize: "0.8rem", color: "var(--text-primary)", lineHeight: "1.4" }}>
              {currentStage.hint[hintIndex]}
            </p>
            {hintIndex < currentStage.hint.length - 1 && (
              <button
                onClick={handleShowHint}
                style={{
                  background: "none",
                  border: "none",
                  color: "var(--color-wire-active)",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  textAlign: "right",
                  alignSelf: "flex-end",
                  marginTop: "4px",
                }}
              >
                {isChildMode ? "つぎのヒントへ ➔" : "次のヒントへ ➔"}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Solution Button */}
      <button
        className="btn btn-secondary"
        onClick={onOpenSolution}
        style={{
          width: "100%",
          justifyContent: "center",
          gap: "6px",
          padding: "9px",
          fontSize: "0.8rem",
          background: "rgba(251, 191, 36, 0.06)",
          border: "1px solid rgba(251, 191, 36, 0.2)",
          color: "var(--color-wire-active)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "rgba(251, 191, 36, 0.12)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(251, 191, 36, 0.06)";
        }}
      >
        <Lightbulb size={14} />
        <span>{isChildMode ? "こたえをみる" : "模範解答を見る"}</span>
      </button>

      {/* Clear/Simulating Status Box */}
      <div
        style={{
          marginTop: "auto",
          padding: "14px",
          borderRadius: "12px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          background: isClear
            ? "rgba(16, 185, 129, 0.1)"
            : isSimulating
            ? "rgba(99, 102, 241, 0.1)"
            : "rgba(255, 255, 255, 0.02)",
          border: `1px solid ${
            isClear
              ? "rgba(16, 185, 129, 0.3)"
              : isSimulating
              ? "rgba(99, 102, 241, 0.3)"
              : "rgba(255, 255, 255, 0.05)"
          }`,
        }}
      >
        {isClear ? (
          <>
            <CheckCircle2 color="var(--color-led-on)" size={20} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontWeight: 800, fontSize: "0.9rem", color: "var(--color-led-on)" }}>
                {isChildMode ? "クリア！" : "CLEAR!"}
              </span>
              <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                {isChildMode ? "LEDが光ったよ！" : "すべてのLEDが点灯しました"}
              </span>
            </div>
          </>
        ) : isSimulating ? (
          <>
            <div
              style={{
                width: "20px",
                height: "20px",
                borderRadius: "50%",
                border: "2px solid rgba(99, 102, 241, 0.2)",
                borderTopColor: "var(--color-and)",
                animation: "spin 1s linear infinite",
              }}
            />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontWeight: 700, fontSize: "0.85rem", color: "var(--color-and)" }}>
                {isChildMode ? "でんきが流れているよ" : "シミュレーション中..."}
              </span>
              <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                {isChildMode ? "スイッチをおしてみてね" : "スイッチを切り替えてみましょう"}
              </span>
            </div>
          </>
        ) : (
          <>
            <AlertCircle color="var(--text-muted)" size={20} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontWeight: 700, fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                {isChildMode ? "じゅんびちゅう" : "設計モード"}
              </span>
              <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>
                {isChildMode ? "部品をおいたらじっこうしよう" : "部品を置いてから実行を押してください"}
              </span>
            </div>
          </>
        )}
      </div>

      {/* CSS Animation for Spinner */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      ` }} />
    </div>
  );
};
