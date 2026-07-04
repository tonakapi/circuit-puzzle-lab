import React, { useEffect } from "react";
import confetti from "canvas-confetti";
import { Award, ArrowRight, Sparkles, RefreshCw } from "lucide-react";

interface ClearModalProps {
  isOpen: boolean;
  stageId: number;
  isLastStage: boolean;
  onNextStage: () => void;
  onRetry: () => void;
  isChildMode: boolean;
}

export const ClearModal: React.FC<ClearModalProps> = ({
  isOpen,
  stageId,
  isLastStage,
  onNextStage,
  onRetry,
  isChildMode,
}) => {
  useEffect(() => {
    if (isOpen) {
      // 豪華な紙吹雪演出
      const duration = 2.5 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

      const randomInRange = (min: number, max: number) => {
        return Math.random() * (max - min) + min;
      };

      const interval: any = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // 左右から紙吹雪を飛ばす
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          colors: ["#fbbf24", "#3b82f6", "#a855f7", "#ec4899", "#10b981"],
        });
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          colors: ["#fbbf24", "#3b82f6", "#a855f7", "#ec4899", "#10b981"],
        });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(3, 7, 18, 0.85)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 999,
        animation: "fadeIn 0.3s ease-out",
      }}
    >
      <div
        className="clear-card-glow"
        style={{
          width: "480px",
          background: "rgba(17, 24, 39, 0.9)",
          border: "1px solid rgba(16, 185, 129, 0.3)",
          borderRadius: "24px",
          padding: "40px 32px",
          textAlign: "center",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
          color: "var(--text-primary)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "24px",
        }}
      >
        {/* Victory Icon Container */}
        <div
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: "rgba(16, 185, 129, 0.1)",
            border: "2px solid var(--color-led-on)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 0 20px rgba(16, 185, 129, 0.3)",
          }}
        >
          <Award size={40} color="var(--color-led-on)" />
        </div>

        {/* Content */}
        <div>
          <span
            style={{
              fontSize: "0.8rem",
              fontWeight: 800,
              color: "var(--color-led-on)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              marginBottom: "8px",
            }}
          >
            <Sparkles size={14} />
            STAGE {stageId} {isChildMode ? "クリア！" : "COMPLETED"}
            <Sparkles size={14} />
          </span>
          <h2
            style={{
              fontSize: "2rem",
              fontWeight: 900,
              letterSpacing: "0.02em",
              background: "linear-gradient(to right, #34d399, #10b981)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {isLastStage
              ? isChildMode
                ? "ぜんぶクリア！おめでとう！"
                : "全ステージクリア！"
              : isChildMode
              ? "せいこう！"
              : "ミッション成功！"}
          </h2>
          <p
            style={{
              fontSize: "0.95rem",
              color: "var(--text-secondary)",
              lineHeight: "1.5",
              marginTop: "12px",
            }}
          >
            {isLastStage
              ? isChildMode
                ? "すべての電子パズルをときあかしたよ！きみはもう回路の天才だ！"
                : "おめでとうございます！すべてのステージをクリアしました。論理回路の基本をマスターしましたね！"
              : isChildMode
              ? "じょうずに電気をつなげられたね！つぎのパズルにちょうせんしよう。"
              : "素晴らしいひらめきです！この調子で次の電子回路パズルへ進みましょう。"}
          </p>
        </div>

        {/* Action Buttons */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            width: "100%",
            marginTop: "8px",
          }}
        >
          {!isLastStage ? (
            <button
              className="btn btn-success"
              onClick={onNextStage}
              style={{
                width: "100%",
                padding: "14px",
                fontSize: "1rem",
                borderRadius: "12px",
              }}
            >
              <span>{isChildMode ? "つぎのステージへ" : "次のステージへ進む"}</span>
              <ArrowRight size={18} />
            </button>
          ) : (
            <button
              className="btn btn-primary"
              onClick={onRetry}
              style={{
                width: "100%",
                padding: "14px",
                fontSize: "1rem",
                borderRadius: "12px",
              }}
            >
              <RefreshCw size={18} />
              <span>{isChildMode ? "もういちどあそぶ" : "最初のステージから遊ぶ"}</span>
            </button>
          )}

          {!isLastStage && (
            <button
              className="btn btn-secondary"
              onClick={onRetry}
              style={{
                width: "100%",
                padding: "12px",
                fontSize: "0.9rem",
                borderRadius: "12px",
              }}
            >
              <span>{isChildMode ? "もういちどやってみる" : "もう一度このステージで遊ぶ"}</span>
            </button>
          )}
        </div>
      </div>

      {/* Animation Definitions */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      ` }} />
    </div>
  );
};
