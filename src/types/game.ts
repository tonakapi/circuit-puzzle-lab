export type PartType =
  | "empty"
  | "power"
  | "wire"
  | "switch"
  | "led"
  | "and"
  | "or"
  | "not"
  | "xor"
  | "clock"
  | "dff";

export type Direction = "up" | "right" | "down" | "left";

export interface Cell {
  part: PartType;
  rotation: number;     // 0, 90, 180, 270 (右回り)
  powered: boolean;      // シミュレーション時の通電状態
  switchOn?: boolean;    // スイッチの開閉状態
  isFixed?: boolean;     // ステージ初期配置で固定され、削除/移動できない部品
  dffState?: boolean;    // Dフリップフロップ用状態
  prevClk?: boolean;     // 前回のクロック入力状態
  label?: string;        // A/B/C/Y/Z など入出力ラベル
}

export interface Position {
  x: number;
  y: number;
}

export interface Stage {
  id: number;
  title: string;
  kanaTitle: string;
  description: string;
  kanaDescription: string;
  availableParts: PartType[];
  initialGrid: Cell[][];
  goal: {
    type: "led_on" | "logic_verify";
    positions?: Position[];
    verify?: (grid: Cell[][]) => boolean;
  };
  hint: string[];
  solutionSteps?: string[]; // 模範解答の手順 (テキスト形式)
}
