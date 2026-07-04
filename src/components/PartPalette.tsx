import React from "react";
import type { PartType } from "../types/game";
import { Trash2 } from "lucide-react";

interface PartInfo {
  type: PartType;
  name: string;
  kanaName: string;
  desc: string;
  kanaDesc: string;
  color: string;
  symbol: string;
}

export const PARTS_INFO: Record<PartType, PartInfo> = {
  power: {
    type: "power",
    name: "電源 (Power)",
    kanaName: "でんげん",
    desc: "電気の出発点。常にON信号を出力します。",
    kanaDesc: "でんきのしゅっぱつてん。いつもでんきをだしつづけるよ。",
    color: "var(--color-power)",
    symbol: "⚡",
  },
  wire: {
    type: "wire",
    name: "電線 (Wire)",
    kanaName: "でんせん",
    desc: "電気を伝える導線。隣接する部品と自動的につながります。",
    kanaDesc: "dんきをとおすみち。まわりのでんせんや部品と自動でつながるよ。",
    color: "var(--color-wire-active)",
    symbol: "⟿",
  },
  switch: {
    type: "switch",
    name: "スイッチ (Switch)",
    kanaName: "すいっち",
    desc: "ONのときだけ電気を通します。シミュレーション中にクリックでON/OFFを切り替えます。",
    kanaDesc: "ON의ときだけ電気をとおすよ。じっこう中にクリックして切り替えられるよ。",
    color: "var(--color-switch-on)",
    symbol: "⏻",
  },
  led: {
    type: "led",
    name: "LED (LED)",
    kanaName: "エルイーディー",
    desc: "電気を受け取ると光るゴールです。すべてのLEDを光らせるとクリア！",
    kanaDesc: "でんきがくると光るよ。ぜんぶのLEDを光らせたらステージクリア！",
    color: "var(--color-led-on)",
    symbol: "💡",
  },
  and: {
    type: "and",
    name: "ANDゲート",
    kanaName: "AND（あんど）",
    desc: "2つの入力が両方ONのときだけ、ONを出力します。",
    kanaDesc: "2つのいりぐちが両方ONのときだけ、右からでんきをだすよ。",
    color: "var(--color-and)",
    symbol: "AND",
  },
  or: {
    type: "or",
    name: "ORゲート",
    kanaName: "OR（おあ）",
    desc: "どちらか一方の入力がONなら、ONを出力します。",
    kanaDesc: "どちらか片方でもONなら、右からでんきをだすよ。",
    color: "var(--color-or)",
    symbol: "OR",
  },
  not: {
    type: "not",
    name: "NOTゲート",
    kanaName: "NOT（のっと）",
    desc: "入力を反転します。ONを入力するとOFFを、OFFを入力するとONを出力します。",
    kanaDesc: "でんきを「はんたい」にするよ。ONならOFF、OFFならONをだすよ。",
    color: "var(--color-not)",
    symbol: "NOT",
  },
  xor: {
    type: "xor",
    name: "XORゲート",
    kanaName: "XOR（えくすおあ）",
    desc: "2つの入力が異なるとき（片方のみON）だけ、ONを出力します。",
    kanaDesc: "2つのいりぐちが「ちがう状態」のときだけ、右からでんきをだすよ。",
    color: "var(--color-or)",
    symbol: "XOR",
  },
  clock: {
    type: "clock",
    name: "クロック (Clock)",
    kanaName: "とけい（くろっく）",
    desc: "一定周期（0.5秒おき）で自動的にONとOFFを交互に繰り返します。",
    kanaDesc: "ピコピコと自動的にONとOFFを交互にくりかえすでんげんだよ。",
    color: "var(--color-power)",
    symbol: "CLK",
  },
  dff: {
    type: "dff",
    name: "Dフリップフロップ",
    kanaName: "きおく（DFF）",
    desc: "クロック（下）が立ち上がった瞬間の入力D（左）の値を記憶してQ（右）から出力します。",
    kanaDesc: "CLK（下）がONになったしゅんかんのD（左）をおぼえて、Q（右）からだすよ。",
    color: "#818cf8",
    symbol: "DFF",
  },
  empty: {
    type: "empty",
    name: "空",
    kanaName: "から",
    desc: "",
    kanaDesc: "",
    color: "transparent",
    symbol: "",
  },
};

interface PartPaletteProps {
  availableParts: PartType[];
  selectedPart: PartType | "delete";
  onSelectPart: (part: PartType | "delete") => void;
  isChildMode: boolean;
}

export const PartPalette: React.FC<PartPaletteProps> = ({
  availableParts,
  selectedPart,
  onSelectPart,
  isChildMode,
}) => {
  // wire は必ず利用可能とし、指定された availableParts をマッピングする
  const displayParts = Array.from(new Set(["wire", ...availableParts])) as PartType[];

  return (
    <div
      className="panel"
      style={{
        width: "300px",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "20px",
        gap: "16px",
        borderRight: "1px solid rgba(255, 255, 255, 0.08)",
        overflowY: "auto",
      }}
    >
      <div>
        <h2
          style={{
            fontSize: "1.1rem",
            fontWeight: 700,
            letterSpacing: "0.05em",
            marginBottom: "4px",
            color: "var(--text-primary)",
          }}
        >
          {isChildMode ? "つかえるぶひん" : "使用可能な部品"}
        </h2>
        <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
          {isChildMode
            ? "おきたいぶひんをえらんでね"
            : "盤面に配置する部品を選択してください"}
        </p>
      </div>

      {/* Parts List */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          flex: 1,
        }}
      >
        {displayParts.map((type) => {
          const info = PARTS_INFO[type];
          if (!info) return null;
          const isSelected = selectedPart === type;

          return (
            <button
              key={type}
              onClick={() => onSelectPart(type)}
              style={{
                width: "100%",
                background: isSelected ? "var(--bg-tertiary)" : "rgba(255, 255, 255, 0.02)",
                border: isSelected
                  ? `2px solid ${info.color}`
                  : "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "12px",
                padding: "12px",
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.2s ease",
                boxShadow: isSelected
                  ? `0 0 15px rgba(255, 255, 255, 0.05), inset 0 0 8px rgba(255, 255, 255, 0.02)`
                  : "none",
              }}
            >
              {/* Part Thumbnail (SVG or text symbol) */}
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "8px",
                  background: "var(--bg-primary)",
                  border: `1px solid ${info.color}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: type === "and" || type === "or" || type === "not" || type === "xor" || type === "dff" ? "0.75rem" : "1.25rem",
                  fontWeight: 800,
                  color: info.color,
                  textShadow: `0 0 6px ${info.color}80`,
                  boxShadow: `0 0 8px ${info.color}20`,
                  flexShrink: 0,
                }}
              >
                {info.symbol}
              </div>

              {/* Part Detail */}
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    color: "var(--text-primary)",
                    marginBottom: "4px",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  {isChildMode ? info.kanaName : info.name}
                </div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--text-secondary)",
                    lineHeight: "1.3",
                  }}
                >
                  {isChildMode ? info.kanaDesc : info.desc}
                </div>
              </div>
            </button>
          );
        })}

        {/* Deletion Tool (Eraser) */}
        <button
          onClick={() => onSelectPart("delete")}
          style={{
            width: "100%",
            background: selectedPart === "delete" ? "rgba(239, 68, 68, 0.15)" : "rgba(255, 255, 255, 0.02)",
            border: selectedPart === "delete"
              ? "2px solid #ef4444"
              : "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "12px",
            padding: "12px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            cursor: "pointer",
            textAlign: "left",
            transition: "all 0.2s ease",
            marginTop: "auto",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "8px",
              background: "var(--bg-primary)",
              border: "1px solid #ef4444",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ef4444",
              boxShadow: "0 0 8px rgba(239, 68, 68, 0.2)",
              flexShrink: 0,
            }}
          >
            <Trash2 size={20} />
          </div>
          <div>
            <div
              style={{
                fontWeight: 700,
                fontSize: "0.9rem",
                color: "#ef4444",
              }}
            >
              {isChildMode ? "けしごむ" : "消しゴム (削除モード)"}
            </div>
            <div
              style={{
                fontSize: "0.75rem",
                color: "var(--text-secondary)",
              }}
            >
              {isChildMode ? "おいたぶひんをけすよ" : "盤面の部品を取り除きます"}
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};
