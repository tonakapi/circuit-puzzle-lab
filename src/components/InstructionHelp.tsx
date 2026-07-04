import React, { useState } from "react";
import { X, HelpCircle, BookOpen, Layers, Lightbulb } from "lucide-react";

interface InstructionHelpProps {
  isOpen: boolean;
  onClose: () => void;
  isChildMode: boolean;
}

type TabType = "guide" | "encyclopedia" | "future";

export const InstructionHelp: React.FC<InstructionHelpProps> = ({
  isOpen,
  onClose,
  isChildMode,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>("guide");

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
        zIndex: 1000,
        animation: "fadeIn 0.2s ease-out",
      }}
    >
      <div
        style={{
          width: "680px",
          height: "580px",
          background: "var(--bg-secondary)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          borderRadius: "20px",
          boxShadow: "0 30px 60px rgba(0,0,0,0.6)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "20px 24px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "rgba(0, 0, 0, 0.15)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <BookOpen size={22} color="var(--color-wire-active)" />
            <h2 style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--text-primary)" }}>
              {isChildMode ? "しつもん & ずかん" : "ヘルプ & 部品図鑑"}
            </h2>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              color: "var(--text-secondary)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "4px",
              borderRadius: "50%",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
          >
            <X size={20} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div
          style={{
            display: "flex",
            background: "rgba(0,0,0,0.08)",
            borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
          }}
        >
          {[
            { id: "guide", label: isChildMode ? "あそびかた" : "遊び方ガイド", icon: <HelpCircle size={16} /> },
            { id: "encyclopedia", label: isChildMode ? "基本のゲート" : "論理ゲート図鑑", icon: <Layers size={16} /> },
            { id: "future", label: isChildMode ? "記憶と計算の部品" : "記憶・計算・クロック", icon: <Lightbulb size={16} /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              style={{
                flex: 1,
                padding: "14px 20px",
                background: activeTab === tab.id ? "var(--bg-secondary)" : "transparent",
                border: "none",
                borderBottom: activeTab === tab.id ? "2.5px solid var(--color-wire-active)" : "2.5px solid transparent",
                color: activeTab === tab.id ? "var(--text-primary)" : "var(--text-secondary)",
                fontWeight: activeTab === tab.id ? 700 : 500,
                fontSize: "0.85rem",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "all 0.2s",
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div style={{ flex: 1, padding: "24px", overflowY: "auto" }}>
          {/* Tab 1: How to Play */}
          {activeTab === "guide" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div>
                <h3 style={{ fontSize: "1rem", color: "var(--color-wire-active)", marginBottom: "6px" }}>
                  {isChildMode ? "① ぶひんをおこう" : "1. 部品を配置する"}
                </h3>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: "1.5" }}>
                  {isChildMode
                    ? "左のメニューからおきたい部品（でんせんなど）をえらび、盤面のグレーのマスをクリックするとおくことができます。"
                    : "左側の「つかえるぶひん」一覧から配置したい部品を選択し、中央のグリッド盤面の空きマスをクリックして配置します。"}
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: "1rem", color: "var(--color-wire-active)", marginBottom: "6px" }}>
                  {isChildMode ? "② ぶひんをまわそう / けそう" : "2. 部品の向き・削除"}
                </h3>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: "1.5" }}>
                  {isChildMode
                    ? "おいた部品をクリックすると、右に90度ずつ回すことができます。まちがえておいた時は、右クリックをするか「けしごむ」をえらんで消せます（もともと置かれていた固定部品は回したり消したりできません）。"
                    : "配置された部品をクリックすると右回りに90度回転します。右クリックするか、パレットの下にある「消しゴム（削除モード）」でセルをクリックすると部品を撤去できます（※最初から置かれている一部の固定部品は編集不可です）。"}
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: "1rem", color: "var(--color-wire-active)", marginBottom: "6px" }}>
                  {isChildMode ? "③ でんきを流してテストしよう" : "3. シミュレーション実行"}
                </h3>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: "1.5" }}>
                  {isChildMode
                    ? "右側の「じっこう」ボタンをおすと、電源からでんきがながれていきます。じっこう中にスイッチをクリックすると、スイッチのON/OFFがきりかわります。LED（光るゴール）がぜんぶ光ればクリアです！"
                    : "右側の「じっこう」ボタンを押すと、回路全体のシミュレーションが始まります。実行中に「スイッチ」パーツをクリックするとON/OFFの開閉をテストできます。クリア条件のすべてのLEDが点灯すればステージクリアです！"}
                </p>
              </div>
            </div>
          )}

          {/* Tab 2: Encyclopedia */}
          {activeTab === "encyclopedia" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {/* AND Gate Description */}
              <div
                style={{
                  background: "rgba(6, 182, 212, 0.03)",
                  border: "1px solid rgba(6, 182, 212, 0.15)",
                  borderRadius: "12px",
                  padding: "16px",
                }}
              >
                <h4 style={{ color: "var(--color-and)", fontWeight: 700, marginBottom: "6px" }}>
                  {isChildMode ? "AND（あんど）ゲート / 論理積" : "ANDゲート (論理積)"}
                </h4>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "10px", lineHeight: "1.4" }}>
                  {isChildMode
                    ? "2つの入り口（左と下）の両方に電気がきている（ON）のときだけ、出口（右）から電気を出します。"
                    : "2つの入力（左、下）の両方がON(1)のときだけ、出力（右）をON(1)にする論理回路です。"}
                </p>
                {/* Truth Table */}
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.75rem", textAlign: "center" }}>
                  <thead>
                    <tr style={{ background: "rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                      <th style={{ padding: "6px" }}>{isChildMode ? "入り口１" : "入力 A"}</th>
                      <th style={{ padding: "6px" }}>{isChildMode ? "入り口２" : "入力 B"}</th>
                      <th style={{ padding: "6px", color: "var(--color-and)" }}>{isChildMode ? "出口" : "出力"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td style={{ padding: "4px" }}>OFF (0)</td><td style={{ padding: "4px" }}>OFF (0)</td><td style={{ padding: "4px", color: "var(--color-and)" }}>OFF (0)</td></tr>
                    <tr><td style={{ padding: "4px" }}>ON (1)</td><td style={{ padding: "4px" }}>OFF (0)</td><td style={{ padding: "4px", color: "var(--color-and)" }}>OFF (0)</td></tr>
                    <tr><td style={{ padding: "4px" }}>OFF (0)</td><td style={{ padding: "4px" }}>ON (1)</td><td style={{ padding: "4px", color: "var(--color-and)" }}>OFF (0)</td></tr>
                    <tr style={{ fontWeight: 800, background: "rgba(6, 182, 212, 0.05)" }}><td style={{ padding: "4px" }}>ON (1)</td><td style={{ padding: "4px" }}>ON (1)</td><td style={{ padding: "4px", color: "var(--color-and)" }}>ON (1) 🎉</td></tr>
                  </tbody>
                </table>
              </div>

              {/* OR Gate Description */}
              <div
                style={{
                  background: "rgba(139, 92, 246, 0.03)",
                  border: "1px solid rgba(139, 92, 246, 0.15)",
                  borderRadius: "12px",
                  padding: "16px",
                }}
              >
                <h4 style={{ color: "var(--color-or)", fontWeight: 700, marginBottom: "6px" }}>
                  {isChildMode ? "OR（おあ）ゲート / 論理和" : "ORゲート (論理和)"}
                </h4>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "10px", lineHeight: "1.4" }}>
                  {isChildMode
                    ? "2つの入り口（左と下）のどちらか片方でも電気がきている（ON）なら、出口（右）から電気を出します。"
                    : "2つの入力のいずれか一方でもON(1)であれば、出力（右）をON(1)にする論理回路です。"}
                </p>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.75rem", textAlign: "center" }}>
                  <thead>
                    <tr style={{ background: "rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                      <th style={{ padding: "6px" }}>{isChildMode ? "入り口１" : "入力 A"}</th>
                      <th style={{ padding: "6px" }}>{isChildMode ? "入り口２" : "入力 B"}</th>
                      <th style={{ padding: "6px", color: "var(--color-or)" }}>{isChildMode ? "出口" : "出力"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td style={{ padding: "4px" }}>OFF (0)</td><td style={{ padding: "4px" }}>OFF (0)</td><td style={{ padding: "4px", color: "var(--color-or)" }}>OFF (0)</td></tr>
                    <tr style={{ background: "rgba(139, 92, 246, 0.02)" }}><td style={{ padding: "4px" }}>ON (1)</td><td style={{ padding: "4px" }}>OFF (0)</td><td style={{ padding: "4px", color: "var(--color-or)" }}>ON (1) 🎉</td></tr>
                    <tr style={{ background: "rgba(139, 92, 246, 0.02)" }}><td style={{ padding: "4px" }}>OFF (0)</td><td style={{ padding: "4px" }}>ON (1)</td><td style={{ padding: "4px", color: "var(--color-or)" }}>ON (1) 🎉</td></tr>
                    <tr style={{ fontWeight: 800, background: "rgba(139, 92, 246, 0.05)" }}><td style={{ padding: "4px" }}>ON (1)</td><td style={{ padding: "4px" }}>ON (1)</td><td style={{ padding: "4px", color: "var(--color-or)" }}>ON (1) 🎉</td></tr>
                  </tbody>
                </table>
              </div>

              {/* NOT Gate Description */}
              <div
                style={{
                  background: "rgba(236, 72, 153, 0.03)",
                  border: "1px solid rgba(236, 72, 153, 0.15)",
                  borderRadius: "12px",
                  padding: "16px",
                }}
              >
                <h4 style={{ color: "var(--color-not)", fontWeight: 700, marginBottom: "6px" }}>
                  {isChildMode ? "NOT（のっと）ゲート / 論理否定" : "NOTゲート (論理否定)"}
                </h4>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "10px", lineHeight: "1.4" }}>
                  {isChildMode
                    ? "電気を「反対」にします。入力（左）に電気がなければONを出力し、あればOFFを出力します。"
                    : "入力（左）の信号を反転して出力（右）へ送る回路です。インバーターとも呼ばれます。"}
                </p>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.75rem", textAlign: "center" }}>
                  <thead>
                    <tr style={{ background: "rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                      <th style={{ padding: "6px" }}>{isChildMode ? "入り口" : "入力"}</th>
                      <th style={{ padding: "6px", color: "var(--color-not)" }}>{isChildMode ? "出口" : "出力"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ background: "rgba(236, 72, 153, 0.03)", fontWeight: 800 }}><td style={{ padding: "4px" }}>OFF (0)</td><td style={{ padding: "4px", color: "var(--color-not)" }}>ON (1) 🎉</td></tr>
                    <tr><td style={{ padding: "4px" }}>ON (1)</td><td style={{ padding: "4px", color: "var(--color-not)" }}>OFF (0)</td></tr>
                  </tbody>
                </table>
              </div>

              {/* [NEW] XOR Gate Description */}
              <div
                style={{
                  background: "rgba(139, 92, 246, 0.03)",
                  border: "1px solid rgba(251, 191, 36, 0.15)",
                  borderRadius: "12px",
                  padding: "16px",
                }}
              >
                <h4 style={{ color: "var(--color-switch-on)", fontWeight: 700, marginBottom: "6px" }}>
                  {isChildMode ? "XOR（えくすおあ）ゲート / 排他的論理和" : "XORゲート (排他的論理和)"}
                </h4>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "10px", lineHeight: "1.4" }}>
                  {isChildMode
                    ? "2つの入り口の状態が「異なるとき（片方だけがONのとき）」だけ、出口からONを出力します。"
                    : "2つの入力（左、下）のON/OFFが異なるときにのみ、出力（右）をONにする論理回路です。"}
                </p>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.75rem", textAlign: "center" }}>
                  <thead>
                    <tr style={{ background: "rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                      <th style={{ padding: "6px" }}>{isChildMode ? "入り口１" : "入力 A"}</th>
                      <th style={{ padding: "6px" }}>{isChildMode ? "入り口２" : "入力 B"}</th>
                      <th style={{ padding: "6px", color: "var(--color-switch-on)" }}>{isChildMode ? "出口" : "出力"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td style={{ padding: "4px" }}>OFF (0)</td><td style={{ padding: "4px" }}>OFF (0)</td><td style={{ padding: "4px", color: "var(--color-switch-on)" }}>OFF (0)</td></tr>
                    <tr style={{ background: "rgba(251, 191, 36, 0.03)", fontWeight: 800 }}><td style={{ padding: "4px" }}>ON (1)</td><td style={{ padding: "4px" }}>OFF (0)</td><td style={{ padding: "4px", color: "var(--color-switch-on)" }}>ON (1) 🎉</td></tr>
                    <tr style={{ background: "rgba(251, 191, 36, 0.03)", fontWeight: 800 }}><td style={{ padding: "4px" }}>OFF (0)</td><td style={{ padding: "4px" }}>ON (1)</td><td style={{ padding: "4px", color: "var(--color-switch-on)" }}>ON (1) 🎉</td></tr>
                    <tr><td style={{ padding: "4px" }}>ON (1)</td><td style={{ padding: "4px" }}>ON (1)</td><td style={{ padding: "4px", color: "var(--color-switch-on)" }}>OFF (0)</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tab 3: Future / Previews */}
          {activeTab === "future" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {/* DFF Component */}
              <div
                style={{
                  background: "rgba(129, 140, 248, 0.03)",
                  border: "1px solid rgba(129, 140, 248, 0.2)",
                  borderRadius: "12px",
                  padding: "16px",
                }}
              >
                <span style={{ fontSize: "0.7rem", padding: "2px 6px", background: "rgba(129, 140, 248, 0.15)", color: "#818cf8", borderRadius: "4px", fontWeight: 700 }}>記憶回路 (Memory)</span>
                <h4 style={{ fontWeight: 700, margin: "6px 0", color: "#818cf8" }}>Dフリップフロップ (D Flip-Flop)</h4>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "10px", lineHeight: "1.4" }}>
                  {isChildMode
                    ? "クロックCLK（下）が立ち上がった（OFFからONになった）しゅんかんに、データD（左）の値を「きおく」して、出力Q（右）から電気を出します。CLKがOFFのあいだは、記憶は変わりません。"
                    : "CLK入力（下）がOFF(0)からON(1)へ立ち上がるタイミングで、D入力（左）の値を内部に記憶し、出力Q（右）に反映し続けます。エッジトリガによる1ビット記憶保持の基本素子です。"}
                </p>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.75rem", textAlign: "center" }}>
                  <thead>
                    <tr style={{ background: "rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                      <th style={{ padding: "6px" }}>{isChildMode ? "データ D" : "データ入力 D"}</th>
                      <th style={{ padding: "6px" }}>{isChildMode ? "クロック CLK" : "クロック CLK"}</th>
                      <th style={{ padding: "6px", color: "#818cf8" }}>{isChildMode ? "つぎの記憶 Q" : "次の出力 Q"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td style={{ padding: "4px" }}>0 または 1</td><td style={{ padding: "4px" }}>0 (変化なし)</td><td style={{ padding: "4px", color: "#818cf8" }}>前のQのまま (保持)</td></tr>
                    <tr style={{ background: "rgba(129, 140, 248, 0.03)", fontWeight: 800 }}><td style={{ padding: "4px" }}>ON (1)</td><td style={{ padding: "4px" }}>0 ➔ 1 (立ち上がり)</td><td style={{ padding: "4px", color: "#818cf8" }}>ON (1) に更新 🎉</td></tr>
                    <tr style={{ background: "rgba(129, 140, 248, 0.03)", fontWeight: 800 }}><td style={{ padding: "4px" }}>OFF (0)</td><td style={{ padding: "4px" }}>0 ➔ 1 (立ち上がり)</td><td style={{ padding: "4px", color: "#818cf8" }}>OFF (0) に更新 🛑</td></tr>
                    <tr><td style={{ padding: "4px" }}>0 または 1</td><td style={{ padding: "4px" }}>1 ➔ 0 (立ち下がり)</td><td style={{ padding: "4px", color: "#818cf8" }}>前のQのまま (保持)</td></tr>
                  </tbody>
                </table>
              </div>

              {/* Clock Component */}
              <div
                style={{
                  background: "rgba(255, 159, 28, 0.03)",
                  border: "1px solid rgba(255, 159, 28, 0.15)",
                  borderRadius: "12px",
                  padding: "16px",
                }}
              >
                <span style={{ fontSize: "0.7rem", padding: "2px 6px", background: "rgba(255, 159, 28, 0.15)", color: "var(--color-power)", borderRadius: "4px", fontWeight: 700 }}>同期信号 (Clock)</span>
                <h4 style={{ fontWeight: 700, margin: "6px 0", color: "var(--color-power)" }}>クロック (Clock Pulse)</h4>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: "1.4" }}>
                  {isChildMode
                    ? "自動的に「ON（電気あり）」と「OFF（電気なし）」を 0.5秒おきに繰り返す時計のパルスです。DFFと組み合わせることで、自動でカウントアップするカウンタなどの機械がつくれます。"
                    : "一定周期（本ゲームでは0.5秒ごと）でONとOFFの状態を交互に出力し続ける信号発生器です。Dフリップフロップと組み合わせることで、カウンタ回路やCPUの処理サイクルを同期・自動実行させます。"}
                </p>
              </div>

              {/* ALU Component Teaser */}
              <div
                style={{
                  background: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid rgba(255, 255, 255, 0.05)",
                  borderRadius: "12px",
                  padding: "16px",
                }}
              >
                <span style={{ fontSize: "0.7rem", padding: "2px 6px", background: "rgba(16, 185, 129, 0.15)", color: "var(--color-led-on)", borderRadius: "4px", fontWeight: 700 }}>加算・減算回路</span>
                <h4 style={{ fontWeight: 700, margin: "6px 0", color: "var(--text-primary)" }}>ALU (演算論理装置)</h4>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: "1.4" }}>
                  {isChildMode
                    ? "AND/OR/XORゲートをたくさん組み合わせることで、足し算（加算）だけでなく、引き算（減算）も切り替えて行える回路（ALU）を作ることができます。これがCPUのメインエンジンになります！"
                    : "論理ゲート（XOR、AND、ORなど）のネットワークに「モード制御スイッチ」を配置することで、1つの回路で『A + B』と『A - B』を切り替えて演算可能な装置（ALU）を構築できます。コンピューターの計算コアそのものです。"}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
