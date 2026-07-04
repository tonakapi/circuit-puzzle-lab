import type { Stage, Cell } from "../types/game";
import { simulateCircuit } from "./simulator";

export function createEmptyGrid(width = 10, height = 8): Cell[][] {
  return Array.from({ length: height }, () =>
    Array.from({ length: width }, () => ({
      part: "empty",
      rotation: 0,
      powered: false,
    }))
  );
}

// 盤面上の指定された種類の固定パーツを座標が上から下、左から右の順にソートして取得する
// これにより、A、B、Cなどの端子の順番を機械的に特定します
function getSortedFixedParts(grid: Cell[][], partType: string): { x: number; y: number }[] {
  const parts: { x: number; y: number }[] = [];
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      if (grid[y][x].part === partType && grid[y][x].isFixed) {
        parts.push({ x, y });
      }
    }
  }
  return parts;
}

// Stage 1~10 の初期グリッド構築
const stage1Grid = createEmptyGrid();
stage1Grid[3][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage1Grid[3][8] = { part: "led", rotation: 0, powered: false, isFixed: true };
stage1Grid[3][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Y" };

const stage2Grid = createEmptyGrid();
stage2Grid[1][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage2Grid[6][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Y" };

const stage3Grid = createEmptyGrid();
stage3Grid[3][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage3Grid[3][4] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "A" };
stage3Grid[3][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Y" };

const stage4Grid = createEmptyGrid();
stage4Grid[2][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage4Grid[2][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "A" };
stage4Grid[5][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage4Grid[5][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "B" };
stage4Grid[3][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Y" };

const stage5Grid = createEmptyGrid();
stage5Grid[2][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage5Grid[2][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "A" };
stage5Grid[5][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage5Grid[5][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "B" };
stage5Grid[3][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Y" };

const stage6Grid = createEmptyGrid();
stage6Grid[3][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage6Grid[3][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "A" };
stage6Grid[3][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Y" };

const stage7Grid = createEmptyGrid();
stage7Grid[2][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage7Grid[2][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "A" };
stage7Grid[5][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage7Grid[5][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "B" };
stage7Grid[3][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Y" };

const stage8Grid = createEmptyGrid();
stage8Grid[3][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage8Grid[3][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "A" };
stage8Grid[1][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Y" };
stage8Grid[5][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Z" };

const stage9Grid = createEmptyGrid();
stage9Grid[1][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage9Grid[1][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "A" };
stage9Grid[3][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage9Grid[3][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "B" };
stage9Grid[6][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage9Grid[6][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "C" };
stage9Grid[3][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Y" };

const stage10Grid = createEmptyGrid();
stage10Grid[1][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage10Grid[1][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "A" };
stage10Grid[3][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage10Grid[3][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "B" };
stage10Grid[6][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage10Grid[6][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "C" };
stage10Grid[3][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Y" };

// [NEW] Stage 11~20 の初期グリッド構築
const stage11Grid = createEmptyGrid();
stage11Grid[2][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage11Grid[2][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "A" };
stage11Grid[5][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage11Grid[5][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "B" };
stage11Grid[3][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Y" };

const stage12Grid = createEmptyGrid();
stage12Grid[2][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage12Grid[2][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "A" };
stage12Grid[5][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage12Grid[5][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "B" };
stage12Grid[2][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "S" };
stage12Grid[5][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "C" };

const stage13Grid = createEmptyGrid();
stage13Grid[1][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage13Grid[1][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "A" };
stage13Grid[3][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage13Grid[3][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "B" };
stage13Grid[6][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage13Grid[6][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "Cin" };
stage13Grid[2][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "S" };
stage13Grid[5][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Co" };

const stage14Grid = createEmptyGrid();
stage14Grid[3][2] = { part: "clock", rotation: 0, powered: false, isFixed: true, label: "CLK" };
stage14Grid[3][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Q" };

const stage15Grid = createEmptyGrid();
stage15Grid[1][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage15Grid[1][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "S" };
stage15Grid[6][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage15Grid[6][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "R" };
stage15Grid[3][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Q" };

const stage16Grid = createEmptyGrid();
stage16Grid[2][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage16Grid[2][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "D" };
stage16Grid[5][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage16Grid[5][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "CLK" };
stage16Grid[3][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Q" };

const stage17Grid = createEmptyGrid();
stage17Grid[3][1] = { part: "clock", rotation: 0, powered: false, isFixed: true, label: "CLK" };
stage17Grid[3][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Q" };

const stage18Grid = createEmptyGrid();
stage18Grid[3][1] = { part: "clock", rotation: 0, powered: false, isFixed: true, label: "CLK" };
stage18Grid[1][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Q0" };
stage18Grid[5][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Q1" };

const stage19Grid = createEmptyGrid();
stage19Grid[1][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage19Grid[1][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "D0" };
stage19Grid[3][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage19Grid[3][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "D1" };
stage19Grid[6][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage19Grid[6][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "WR" };
stage19Grid[2][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Q0" };
stage19Grid[5][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Q1" };

const stage20Grid = createEmptyGrid();
stage20Grid[1][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage20Grid[1][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "A" };
stage20Grid[3][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage20Grid[3][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "B" };
stage20Grid[6][1] = { part: "power", rotation: 0, powered: false, isFixed: true };
stage20Grid[6][3] = { part: "switch", rotation: 0, powered: false, switchOn: false, isFixed: true, label: "M" };
stage20Grid[2][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "S" };
stage20Grid[5][8] = { part: "led", rotation: 0, powered: false, isFixed: true, label: "Co" };

export const stages: Stage[] = [
  {
    id: 1,
    title: "ライトを光らせよう",
    kanaTitle: "らいとをひからせよう",
    description: "電源（でんきの出発点）とLED（光るゴール）を電線でつなぎましょう。",
    kanaDescription: "でんげん（でんきのしゅっぱつてん）とLED（ひかるごーる）をでんせんでつなごう。",
    availableParts: ["wire"],
    initialGrid: stage1Grid,
    goal: {
      type: "led_on",
      positions: [{ x: 8, y: 3 }],
    },
    hint: [
      "「wire（でんせん）」をえらんで、グレーのマスをクリックして配置しよう。",
      "電源の右側からLEDの左側まで、電線を横一列にならべてつなげてみよう。",
      "電線がつながったら、画面右側の「じっこう」ボタンを押してみてね！",
    ],
    solutionSteps: [
      "パレットから「wire（電線）」を選択します。",
      "電源（4行目・2列目）の右隣から、LED(Y)（4行目・9列目）の直前まで、同じ行に電線を6マス横一直線に並べます。",
      "電源 → [電線×6] → LED(Y) と横一列につながれば完成です。",
      "「じっこう（電気を流す）」ボタンを押してLED(Y)が光ることを確認しましょう！",
    ],
  },
  {
    id: 2,
    title: "曲がる電線",
    kanaTitle: "まがるでんせん",
    description: "電源とLEDの高さがずれています。電線を曲げてつなぎましょう。",
    kanaDescription: "でんげんとLEDのたかさがずれているよ。でんせんをまげてつなごう。",
    availableParts: ["wire"],
    initialGrid: stage2Grid,
    goal: {
      type: "led_on",
      positions: [{ x: 8, y: 6 }],
    },
    hint: [
      "電線は上下左右どこにでも自動的につながる「万能電線」だよ。",
      "電源から右に進んでから、下に曲がって、また右に進んでLEDへつないでみよう。",
      "階段のような形で電線をならべてから「じっこう」を押してみよう！",
    ],
    solutionSteps: [
      "パレットから「wire（電線）」を選択します。",
      "まず電源（2行目・2列目）の右隣〜9列目まで、2行目に電線を7マス横に並べます。",
      "次に2行目の9列目から7行目の9列目まで、縦に電線を4マス並べます。",
      "これで電気が 電源→右→下→LED(Y) の順に流れます。「じっこう」を押して確認しましょう！",
    ],
  },
  {
    id: 3,
    title: "スイッチで光らせよう",
    kanaTitle: "すいっちでひからせよう",
    description: "スイッチを電線の途中に挟み、クリックしてONにした状態でLEDを光らせましょう。",
    kanaDescription: "すいっちをでんせんのあいだにはさもう。すいっちをONにしてLEDをひからせてね。",
    availableParts: ["wire"],
    initialGrid: stage3Grid,
    goal: {
      type: "led_on",
      positions: [{ x: 8, y: 3 }],
    },
    hint: [
      "最初から置かれている「スイッチ」の左右に電線をつなごう。",
      "「じっこう」ボタンを押した後、盤面のスイッチをクリックするとON/OFFが切り替わるよ。",
      "スイッチがONのときだけ、でんきが流れてLEDが光るよ！",
    ],
    solutionSteps: [
      "スイッチA（4行目・5列目）はすでに配置されています。",
      "電源（4行目・2列目）とスイッチAの間に、電線を2マス（3〜4列目）配置します。",
      "スイッチAとLED(Y)の間に、電線を4マス（6〜9列目の手前まで）配置します。",
      "「じっこう」を押してからスイッチA をクリックしてONにすると、LED(Y)が光ります！",
    ],
  },
  {
    id: 4,
    title: "2つのスイッチ (AND)",
    kanaTitle: "ふたつのすいっち (AND)",
    description: "「ANDゲート」は2つの入力が両方ONのときだけONを出力します。両方ONで光る回路を作ってください。",
    kanaDescription: "「AND（あんど）」は、2つのいりぐちが両方ONのときだけ、でんきを通すよ。両方ONでひかるようにしよう。",
    availableParts: ["wire", "and"],
    initialGrid: stage4Grid,
    goal: {
      type: "led_on",
      positions: [{ x: 8, y: 3 }],
    },
    hint: [
      "「AND（あんど）」を盤面に置こう。ANDゲートは左側と下側が入り口、右側が出口だよ。",
      "スイッチAからANDの左へ、スイッチBからANDの下へ電線をつなぎ、ANDの右からLEDへつなごう。",
      "配置できたら「じっこう」を押し、2つのスイッチを両方ONにしてLEDが光るかたしかめよう！",
    ],
    solutionSteps: [
      "パレットから「and（ANDゲート）」を選択し、グリッド中央（3行目・6列目あたり）に配置します。",
      "スイッチA（3行目・4列目）→電線→ANDの左入力ピン へつなぎます。",
      "スイッチB（6行目・4列目）→電線→下方向に移動→ANDの下入力ピン へつなぎます。",
      "ANDの右出力→電線→LED(Y)（4行目・9列目）へつなぎます。",
      "「じっこう」後、スイッチA とスイッチB を両方ONにするとLED(Y)が光ります！",
    ],
  },
  {
    id: 5,
    title: "どちらかのスイッチ (OR)",
    kanaTitle: "どちらかのすいっち (OR)",
    description: "「ORゲート」はどちらか片方の入力がONならONを出力します。どちらを押しても光るようにしましょう。",
    kanaDescription: "「OR（おあ）」は、どちらか片方のいりぐちがONなら、でんきを通すよ。どっちを押してもひかるようにしよう。",
    availableParts: ["wire", "or"],
    initialGrid: stage5Grid,
    goal: {
      type: "led_on",
      positions: [{ x: 8, y: 3 }],
    },
    hint: [
      "「OR（おあ）」を盤面に置こう。ORゲートは左側と下側が入り口、右側が出口だよ。",
      "スイッチAからORの左へ、スイッチBからORの下へつなぎ、ORの右からLEDへつなごう。",
      "「じっこう」を押して、スイッチAだけ、またはスイッチBだけをONにしたときに光ればクリアだよ！",
    ],
    solutionSteps: [
      "パレットから「or（ORゲート）」を選択し、グリッド中央（3行目・6列目あたり）に配置します。",
      "スイッチA（3行目・4列目）→電線→ORの左入力ピン へつなぎます。",
      "スイッチB（6行目・4列目）→電線→下方向に移動→ORの下入力ピン へつなぎます。",
      "ORの右出力→電線→LED(Y)（4行目・9列目）へつなぎます。",
      "「じっこう」後、スイッチA か スイッチB のどちらか一方だけONでもLED(Y)が光ればクリアです！",
    ],
  },
  {
    id: 6,
    title: "反対の信号 (NOT)",
    kanaTitle: "はんたいのしぐなる (NOT)",
    description: "「NOTゲート」は入力を反転します。スイッチがOFFのときLEDが光り、ONのとき消える回路を作ります。",
    kanaDescription: "「NOT（のっと）」は、でんきを「はんたい」にするよ。ONならOFFに、OFFならONにするよ。",
    availableParts: ["wire", "not"],
    initialGrid: stage6Grid,
    goal: {
      type: "led_on",
      positions: [{ x: 8, y: 3 }],
    },
    hint: [
      "「NOT（のっと）」は左側が入り口、右側が出口だよ。入ってきた電気をはんたいにするよ。",
      "スイッチの右側にNOTゲートを置き、NOTゲートの右側からLEDへつなごう。",
      "「じっこう」ボタンを押したとき、スイッチがOFFならLEDが光り、ONにすると消えるよ！",
    ],
    solutionSteps: [
      "パレットから「not（NOTゲート）」を選択し、スイッチA（4行目）の右側（5列目あたり）に配置します。",
      "電源（4行目・2列目）→電線→スイッチA（4行目・4列目）→電線→NOT（4行目・5列目）の左入力 とつなぎます。",
      "NOT の右出力→電線→LED(Y)（4行目・9列目）へつなぎます。",
      "「じっこう」後、スイッチA が OFF のとき NOT が ON を出力してLED(Y)が光ります。スイッチをONにすると消えます！",
    ],
  },
  {
    id: 7,
    title: "ANDとNOT",
    kanaTitle: "ANDとNOTのくみあわせ",
    description: "「スイッチAがON」かつ「スイッチBがOFF」のときだけLEDが光る回路を作りましょう。",
    kanaDescription: "「スイッチAがON」で「スイッチBがOFF」のときだけひかるようにしよう。ANDとNOTをあわせるよ。",
    availableParts: ["wire", "and", "not"],
    initialGrid: stage7Grid,
    goal: {
      type: "led_on",
      positions: [{ x: 8, y: 3 }],
    },
    hint: [
      "スイッチAの信号はそのまま、スイッチBの信号は「NOT」を通して「AND」につなごう。",
      "ANDゲートの左側にスイッチAを、下側にスイッチBを通した「NOT」の出力をつなぐよ。",
      "スイッチAをON、スイッチBをOFFにしたときだけLEDが光ることを確認してね！",
    ],
    solutionSteps: [
      "まずスイッチB（6行目・4列目）の右に「not（NOT）」を配置し、電源→スイッチB→NOT とつなぎます。",
      "中央に「and（AND）」を配置します（例：4行目・6列目）。",
      "スイッチA（3行目・4列目）→電線→ANDの左入力ピン へつなぎます。",
      "NOTの出力→電線→ANDの下入力ピン へつなぎます（縦の電線で繋ぎます）。",
      "ANDの右出力→電線→LED(Y) へつなぎます。",
      "スイッチA=ON、スイッチB=OFFのときだけLED(Y)が光ることを確認してクリア！",
    ],
  },
  {
    id: 8,
    title: "複数LED",
    kanaTitle: "ふたつのともしび",
    description: "1つのスイッチをONにすると、2つのLEDが同時に光るように電線を分岐させてください。",
    kanaDescription: "1つのスイッチで、2つのLEDが同時に光るようにしよう。でんせんを「えだわかれ」させるよ。",
    availableParts: ["wire"],
    initialGrid: stage8Grid,
    goal: {
      type: "led_on",
      positions: [
        { x: 8, y: 1 },
        { x: 8, y: 5 },
      ],
    },
    hint: [
      "電線は十字やT字のように、交差点を作ると電気をいくつかの方向に分けることができるよ。",
      "スイッチの右側から上と下の2つのLEDに向かって、電線を引き伸ばそう。",
      "すべてのLEDに電線がつながり、両方とも光るかたしかめよう！",
    ],
    solutionSteps: [
      "電源（4行目・2列目）→スイッチA（4行目・4列目）→電線を接続します。",
      "スイッチAの右（5列目）に電線を置き、そこから上方向（2行目）に縦の電線を引き、左向から右隣のLED(Y)（2行目・9列目）へつなぎます。",
      "同様にスイッチAの右から下方向（6行目）に縦の電線を引き、LED(Z)（6行目・9列目）へつなぎます。",
      "「じっこう」後にスイッチAをONにすると、LED(Y)とLED(Z)の両方が同時に光ることを確認してクリア！",
    ],
  },
  {
    id: 9,
    title: "条件分岐",
    kanaTitle: "じょうけんぶんき",
    description: "「(AとBがON) または CがON」のときにLEDが光る回路を作ってください。ANDとORを使用します。",
    kanaDescription: "「（AとBの両方がON） または （CがON）」のときにLEDが光るようにしよう。ANDとORを組み合わせるよ。",
    availableParts: ["wire", "and", "or"],
    initialGrid: stage9Grid,
    goal: {
      type: "led_on",
      positions: [{ x: 8, y: 3 }],
    },
    hint: [
      "まずスイッチAとBを「AND」の入力（左と下）につなごう。",
      "次に、ANDの出力とスイッチCの信号を「OR」の入力（左と下）につなごう。",
      "最後にORの出力をLEDにつなごう。これで条件通りの回路になるよ！",
    ],
    solutionSteps: [
      "「and」を中左側（4行目・6列目あたり）に配置し、スイッチA→AND左入力・スイッチB→AND下入力 とつなぎます。",
      "「or」を中央右側（4行目・7列目あたり）に配置します。",
      "ANDの右出力→電線→ORの左入力 とつなぎます。",
      "スイッチC（7行目・4列目）→電線→ORの下入力 とつなぎます（縦電線で接続）。",
      "ORの右出力→電線→LED(Y) へつなぎます。",
    ],
  },
  {
    id: 10,
    title: "小テスト",
    kanaTitle: "さいごのてすと",
    description: "「(AがON または BがON) かつ CがOFF」のときにLEDが光る回路を作ってください。",
    kanaDescription: "「（A または B がON） かつ （C がOFF）」のときにLEDが光るようにしよう。これまでの全部をつかうよ！",
    availableParts: ["wire", "and", "or", "not"],
    initialGrid: stage10Grid,
    goal: {
      type: "led_on",
      positions: [{ x: 8, y: 3 }],
    },
    hint: [
      "「AまたはBがON」はORゲートで実現できるよ。スイッチAとBをORゲートにつなごう。",
      "「CがOFF」はNOTゲートで反転させるよ。スイッチCをNOTゲートにつなごう。",
      "最後に、ORゲートの出力とNOTゲートの出力を「ANDゲート」につないで、その先をLEDにつなごう！",
    ],
    solutionSteps: [
      "「or」を中左（3行目・6列目あたり）に配置し、スイッチA→OR左入力・スイッチB→OR下入力 とつなぎます。",
      "「not」をスイッチC（7行目）の右側に配置し、電源→スイッチC→NOT とつなぎます。",
      "「and」を中央右（4行目・7列目あたり）に配置します。",
      "ORの右出力→AND左入力、NOTの出力→縦電線→AND下入力 とつなぎます。",
      "ANDの右出力→電線→LED(Y) へつなぎます。",
    ],
  },
  // [NEW] Stage 11~20: 真理値自動検証 (verify) 付きの難関ステージ群
  {
    id: 11,
    title: "排他的論理和 (XOR)",
    kanaTitle: "ちがうときだけ ON (XOR)",
    description: "「スイッチAとスイッチBのON/OFFが異なるときだけ」LEDが光るXOR回路を作ってください。XORゲートを使用します。",
    kanaDescription: "2つのスイッチが「ちがう状態」のときだけLEDが光る回路を作ろう。「XOR」のぶひんを使うよ。",
    availableParts: ["wire", "xor"],
    initialGrid: stage11Grid,
    goal: {
      type: "logic_verify",
      verify: (grid: Cell[][]): boolean => {
        const switches = getSortedFixedParts(grid, "switch");
        const leds = getSortedFixedParts(grid, "led");
        if (switches.length !== 2 || leds.length !== 1) return false;
        
        const swA = switches[0];
        const swB = switches[1];
        const led = leds[0];

        // 4パターンの真理値検証
        const testPatterns = [
          { a: false, b: false, expected: false },
          { a: true,  b: false, expected: true },
          { a: false, b: true,  expected: true },
          { a: true,  b: true,  expected: false },
        ];

        return testPatterns.every((pattern) => {
          const tempGrid = grid.map((row) => row.map((cell) => ({ ...cell })));
          tempGrid[swA.y][swA.x].switchOn = pattern.a;
          tempGrid[swA.y][swA.x].powered = pattern.a;
          tempGrid[swB.y][swB.x].switchOn = pattern.b;
          tempGrid[swB.y][swB.x].powered = pattern.b;

          const simulated = simulateCircuit(tempGrid);
          return simulated[led.y][led.x].powered === pattern.expected;
        });
      },
    },
    hint: [
      "新パーツ「XOR（えくすおあ）」を配置してみよう。左と下が入り口で、右が出口だよ。",
      "スイッチAをXORの左に、スイッチBをXORの下につないで、XORの右からLEDに配線しよう。",
      "「じっこう」を押して、スイッチを両方ONにすると消え、片方だけONのときに光ればクリアだよ！",
    ],
    solutionSteps: [
      "「xor（XORゲート）」をグリッド中央（4行目・6列目あたり）に配置します。",
      "スイッチA（3行目・4列目）→電線→XORの左入力ピン へつなぎます。",
      "スイッチB（6行目・4列目）→電線→XORの下入力ピン へつなぎます（縦電線で接続）。",
      "XORの右出力→電線→LED(Y)（4行目・9列目）へつなぎます。",
      "「じっこう」後、AとBが『違う』ときだけLED(Y)が光ることを確認してクリア！",
    ],
  },
  {
    id: 12,
    title: "半加算器 (Half Adder)",
    kanaTitle: "1桁のたしざん (半加算器)",
    description: "スイッチAとBの二進数1桁の足し算回路を作ります。足し算の結果（Sum、上のLED）と、繰り上がり（Carry、下のLED）を正しく出力する回路を構成してください。",
    kanaDescription: "スイッチAとBのたしざん機械を作ろう。たし算のこたえ（Sum、うえのLED）と、くり上がり（Carry、したのLED）を正しくつなごう。",
    availableParts: ["wire", "and", "xor"],
    initialGrid: stage12Grid,
    goal: {
      type: "logic_verify",
      verify: (grid: Cell[][]): boolean => {
        const switches = getSortedFixedParts(grid, "switch");
        const leds = getSortedFixedParts(grid, "led");
        if (switches.length !== 2 || leds.length !== 2) return false;
        
        const swA = switches[0];
        const swB = switches[1];
        const ledSum = leds[0]; // 上
        const ledCarry = leds[1]; // 下

        // 半加算器の真理値表: Sum = A ^ B, Carry = A & B
        const testPatterns = [
          { a: false, b: false, sum: false, carry: false },
          { a: true,  b: false, sum: true,  carry: false },
          { a: false, b: true,  sum: true,  carry: false },
          { a: true,  b: true,  sum: false, carry: true },
        ];

        return testPatterns.every((pattern) => {
          const tempGrid = grid.map((row) => row.map((cell) => ({ ...cell })));
          tempGrid[swA.y][swA.x].switchOn = pattern.a;
          tempGrid[swA.y][swA.x].powered = pattern.a;
          tempGrid[swB.y][swB.x].switchOn = pattern.b;
          tempGrid[swB.y][swB.x].powered = pattern.b;

          const simulated = simulateCircuit(tempGrid);
          return (
            simulated[ledSum.y][ledSum.x].powered === pattern.sum &&
            simulated[ledCarry.y][ledCarry.x].powered === pattern.carry
          );
        });
      },
    },
    hint: [
      "1桁の足し算の答え(Sum)は「XOR」、繰り上がり(Carry)は「AND」で計算できるよ。",
      "スイッチA, B of 信号を分岐させて、ANDゲートとXORゲートの両方にそれぞれつなごう。",
      "XORゲートの出力を上のLED(Sum)、ANDゲートの出力を下のLED(Carry)につないでテストしよう！",
    ],
    solutionSteps: [
      "パレットから「and（ANDゲート）」と「xor（XORゲート）」を選択します。",
      "グリッド中央あたり（例：XORを3行目・6列目、ANDを6行目・6列目）に配置します。",
      "入力スイッチA（3行目・4列目）から分岐電線を伸ばし、XORの左入力（3行目・5列目）と、ANDの左入力（6行目・5列目）につなぎます。",
      "入力スイッチB（6行目・4列目）から分岐電線を伸ばし、XORの下入力（4行目・6列目）と、ANDの下入力（7行目・6列目）につなぎます。",
      "XORの右出力 → 電線 → 上のLED(S)（3行目・9列目）へ配線します。",
      "ANDの右出力 → 電線 → 下のLED(C)（6行目・9列目）へ配線します。",
      "「じっこう」後、スイッチA, BのON/OFFに応じてSumとCarryが正しく動作することを確認しましょう！",
    ],
  },
  {
    id: 13,
    title: "全加算器 (Full Adder)",
    kanaTitle: "くり上がりのあるたしざん",
    description: "入力A、Bに加え、下の桁からの繰り上がり(Carry In)を含む3つの入力を正しく足し算し、Sum（上のLED）とCarry Out（下のLED）に結果を出力する「全加算器」を作成してください。",
    kanaDescription: "3つのスイッチ（A、B、くり上がり）をたしざんする回路を作ろう。こたえ（Sum、うえ）と、つぎへのくり上がり（Carry、した）に正しくつなごう。",
    availableParts: ["wire", "and", "or", "xor"],
    initialGrid: stage13Grid,
    goal: {
      type: "logic_verify",
      verify: (grid: Cell[][]): boolean => {
        const switches = getSortedFixedParts(grid, "switch");
        const leds = getSortedFixedParts(grid, "led");
        if (switches.length !== 3 || leds.length !== 2) return false;
        
        const swA = switches[0];
        const swB = switches[1];
        const swCin = switches[2];
        const ledSum = leds[0];
        const ledCarry = leds[1];

        // 3つの入力の足し算 (0~3) に対する期待値
        for (let a = 0; a <= 1; a++) {
          for (let b = 0; b <= 1; b++) {
            for (let cin = 0; cin <= 1; cin++) {
              const sumVal = (a + b + cin) % 2 === 1;
              const carryVal = (a + b + cin) >= 2;

              const tempGrid = grid.map((row) => row.map((cell) => ({ ...cell })));
              tempGrid[swA.y][swA.x].switchOn = a === 1;
              tempGrid[swA.y][swA.x].powered = a === 1;
              tempGrid[swB.y][swB.x].switchOn = b === 1;
              tempGrid[swB.y][swB.x].powered = b === 1;
              tempGrid[swCin.y][swCin.x].switchOn = cin === 1;
              tempGrid[swCin.y][swCin.x].powered = cin === 1;

              const simulated = simulateCircuit(tempGrid);
              if (
                simulated[ledSum.y][ledSum.x].powered !== sumVal ||
                simulated[ledCarry.y][ledCarry.x].powered !== carryVal
              ) {
                return false;
              }
            }
          }
        }
        return true;
      },
    },
    hint: [
      "全加算器は「半加算器」を2つと「ORゲート」1つを組み合わせて作ることができるよ。",
      "まずAとBを半加算器(XORとAND)に通す。そのXORの出力と、もう一つの入力(Cin)を2つ目の半加算器に通そう。",
      "2つ目のXORの出力がSum(上)になる。2つのANDの出力をORゲートでまとめるとCarry Out(下)になるよ！",
    ],
    solutionSteps: [
      "半加算器（XORとAND）を2セットと、ORゲートを1つ使用します。",
      "1段目の半加算器: スイッチA（2行目・4列目）とスイッチB（4行目・4列目）を、1つ目の「XOR_1」と「AND_1」の入力（左・下）にそれぞれつなぎます。",
      "2段目の半加算器: 1つ目のXOR_1の出力と、スイッチCin（7行目・4列目）の信号を、2つ目の「XOR_2」と「AND_2」の入力（左・下）につなぎます。",
      "XOR_2の右出力 → 電線 → 上のLED(S)（3行目・9列目）へつなぎます。",
      "AND_1の出力とAND_2の出力をそれぞれ電線で引き、中央右側の「ORゲート」の入力（左・下）へ接続します。",
      "ORゲートの右出力 → 電線 → 下のLED(Co)（6行目・9列目）へつなぎます。",
      "「じっこう」を押して、3つの入力のON/OFF組み合わせに応じた加算（SumとCarry Out）が正しく行われるか確認します。",
    ],
  },
  {
    id: 14,
    title: "時計のチクタク (Clock)",
    kanaTitle: "ピコピコ動く時計 (Clock)",
    description: "クロック発振器(一定周期でON/OFFを繰り返す電源)からLEDへ電線をつなぎ、自動で点滅する回路を作ってください。",
    kanaDescription: "自動でON/OFFする時計（クロック）をLEDにつなげて、ピコピコ点滅させてみよう。",
    availableParts: ["wire"],
    initialGrid: stage14Grid,
    goal: {
      type: "led_on",
      positions: [{ x: 8, y: 3 }],
    },
    hint: [
      "盤面にある「clock（クロック）」は、実行すると自動で0.5秒おきにONとOFFを繰り返すよ。",
      "クロックの右側にある矢印からLEDに向かって、電線をまっすぐつなごう。",
      "「じっこう」ボタンを押すと、何も操作しなくてもLEDが自動でチクタク点滅し始めるよ！",
    ],
    solutionSteps: [
      "すでに配置されているクロック（4行目・3列目）の右側から、LED(Q)（4行目・9列目）の左側まで、電線を横一直線につなぎます。",
      "「じっこう」ボタンを押すと、クロック発振器が自動で周期的な信号を送り、LEDが自動で点滅を開始します。",
    ],
  },
  {
    id: 15,
    title: "記憶回路 (SRラッチ)",
    kanaTitle: "おぼえる機械 (SRラッチ)",
    description: "スイッチS(Set)をONにするとLEDが点灯し、SをOFFに戻しても点灯したまま記憶し、スイッチR(Reset)をONにしたときに初めて消灯する「記憶回路(SRラッチ)」を作ってください。",
    kanaDescription: "Sを押すとONになっておぼえ、SをはなしてもONのままになり、Rを押すとOFFになる「おぼえる回路」を作ろう。",
    availableParts: ["wire", "nor", "or", "and", "not"], // ORとNOTでNORを作る、またはAND/ORの帰還回路
    initialGrid: stage15Grid,
    goal: {
      type: "logic_verify",
      verify: (grid: Cell[][]): boolean => {
        const switches = getSortedFixedParts(grid, "switch");
        const leds = getSortedFixedParts(grid, "led");
        if (switches.length !== 2 || leds.length !== 1) return false;

        const swS = switches[0]; // Set
        const swR = switches[1]; // Reset
        const led = leds[0];

        // 状態遷移テストをシミュレート
        // 初期状態: LEDはOFF
        let tempGrid = grid.map((row) => row.map((cell) => ({ ...cell })));
        tempGrid[swS.y][swS.x].switchOn = false; tempGrid[swS.y][swS.x].powered = false;
        tempGrid[swR.y][swR.x].switchOn = false; tempGrid[swR.y][swR.x].powered = false;
        
        let sim = simulateCircuit(tempGrid);
        if (sim[led.y][led.x].powered) return false; // 最初はOFFであるべき

        // 1. S = 1, R = 0 ➔ LED点灯 (記憶書込み)
        tempGrid = sim.map((row) => row.map((cell) => ({ ...cell })));
        tempGrid[swS.y][swS.x].switchOn = true; tempGrid[swS.y][swS.x].powered = true;
        sim = simulateCircuit(tempGrid);
        if (!sim[led.y][led.x].powered) return false;

        // 2. S = 0, R = 0 ➔ LED点灯維持 (記憶保持)
        tempGrid = sim.map((row) => row.map((cell) => ({ ...cell })));
        tempGrid[swS.y][swS.x].switchOn = false; tempGrid[swS.y][swS.x].powered = false;
        sim = simulateCircuit(tempGrid);
        if (!sim[led.y][led.x].powered) return false;

        // 3. S = 0, R = 1 ➔ LED消灯 (リセット)
        tempGrid = sim.map((row) => row.map((cell) => ({ ...cell })));
        tempGrid[swR.y][swR.x].switchOn = true; tempGrid[swR.y][swR.x].powered = true;
        sim = simulateCircuit(tempGrid);
        if (sim[led.y][led.x].powered) return false;

        // 4. S = 0, R = 0 ➔ LED消灯維持 (消灯状態の保持)
        tempGrid = sim.map((row) => row.map((cell) => ({ ...cell })));
        tempGrid[swR.y][swR.x].switchOn = false; tempGrid[swR.y][swR.x].powered = false;
        sim = simulateCircuit(tempGrid);
        if (sim[led.y][led.x].powered) return false;

        return true;
      },
    },
    hint: [
      "出力（LED）の電気を自分の入力に引き戻してぐるぐる循環させる「自己保持（帰還）」回路を作るよ。",
      "Sスイッチの信号と、LEDからの帰還信号を「OR」につなぎ、そのORの出力をRスイッチの「NOT」の信号と「AND」につなごう。",
      "そのANDの出力をLEDへつなぎつつ、分岐させてORゲートの片方の入力に戻すことでSRラッチが完成するよ！",
    ],
    solutionSteps: [
      "自己保持（帰還）回路を作ります。必要な素子は「ORゲート」「ANDゲート」「NOTゲート」です。",
      "1. 中央付近に「ORゲート」（例: 3行目・5列目）を右向きに配置し、スイッチS（2行目・4列目）の右から電線でOR of 左入力につなぎます。",
      "2. スイッチR（7行目・4列目）の右側に「NOTゲート」を配置し、スイッチRの信号を反転させます。",
      "3. ORゲートの右隣（または少し右）に「ANDゲート」を配置し、ORの出力（左入力へ）とNOTの出力（下入力へ）をつなぎます。",
      "4. ANDの右出力から電線でLED(Q)（4行目・9列目）へ接続します。",
      "5. LED(Q)の手前から電線を上（または下）に分岐させ、ORゲートの空いている下入力へぐるっと戻して接続します（帰還配線）。",
      "「じっこう」後、Sスイッチを一度ONにしてからOFFに戻してもLEDが点灯したまま保持され、RスイッチをONにすると消灯することを確認します。",
    ],
  },
  {
    id: 16,
    title: "Dフリップフロップ (DFF)",
    kanaTitle: "タイミングでおぼえる (DFF)",
    description: "Dフリップフロップ（DFF）パーツを配置し、CLKスイッチ（下）がONになった瞬間に、Dスイッチ（左）に入力されているON/OFF状態を記憶してQ（右）から出力する回路を作ってください。",
    kanaDescription: "「きおく（DFF）」のぶひんをおこう。CLKスイッチ（下）がONになった瞬間に、D（左）の状態をおぼえて右から出す回路にしよう。",
    availableParts: ["wire", "dff"],
    initialGrid: stage16Grid,
    goal: {
      type: "logic_verify",
      verify: (grid: Cell[][]): boolean => {
        const switches = getSortedFixedParts(grid, "switch");
        const leds = getSortedFixedParts(grid, "led");
        if (switches.length !== 2 || leds.length !== 1) return false;

        const swD = switches[0];   // データ
        const swClk = switches[1]; // クロック
        const led = leds[0];

        // 状態遷移テスト
        let tempGrid = grid.map((row) => row.map((cell) => ({ ...cell, dffState: false, prevClk: false })));
        
        // D=1, CLK=0 ➔ Qはまだ0のはず (立ち上がり前)
        tempGrid[swD.y][swD.x].switchOn = true; tempGrid[swD.y][swD.x].powered = true;
        tempGrid[swClk.y][swClk.x].switchOn = false; tempGrid[swClk.y][swClk.x].powered = false;
        let sim = simulateCircuit(tempGrid);
        if (sim[led.y][led.x].powered) return false;

        // D=1, CLK=0 ➔ CLK=1 (立ち上がりエッジ発生!) ➔ Qは1になるはず
        tempGrid = sim.map((row) => row.map((cell) => ({ ...cell })));
        tempGrid[swClk.y][swClk.x].switchOn = true; tempGrid[swClk.y][swClk.x].powered = true;
        sim = simulateCircuit(tempGrid);
        if (!sim[led.y][led.x].powered) return false;

        // D=0, CLK=1 ➔ Qは1を維持するはず (CLKが変化しないため)
        tempGrid = sim.map((row) => row.map((cell) => ({ ...cell })));
        tempGrid[swD.y][swD.x].switchOn = false; tempGrid[swD.y][swD.x].powered = false;
        sim = simulateCircuit(tempGrid);
        if (!sim[led.y][led.x].powered) return false;

        // D=0, CLK=1 ➔ CLK=0 ➔ CLK=1 (次の立ち上がり!) ➔ Qは0に更新されるはず
        tempGrid = sim.map((row) => row.map((cell) => ({ ...cell })));
        tempGrid[swClk.y][swClk.x].switchOn = false; tempGrid[swClk.y][swClk.x].powered = false;
        sim = simulateCircuit(tempGrid); // 下げる
        tempGrid = sim.map((row) => row.map((cell) => ({ ...cell })));
        tempGrid[swClk.y][swClk.x].switchOn = true; tempGrid[swClk.y][swClk.x].powered = true;
        sim = simulateCircuit(tempGrid); // 上げる
        if (sim[led.y][led.x].powered) return false;

        return true;
      },
    },
    hint: [
      "「DFF」パーツを置こう。左がD入力、下がCLK入力、右がQ出力だよ。",
      "データスイッチをDFFの左につなぎ、クロック用スイッチをDFFの下につなぎ、DFFの右をLEDへつなごう。",
      "実行し、DスイッチをONにしてから、CLKスイッチをONにした瞬間にLEDが点灯することを確認してね！",
    ],
    solutionSteps: [
      "パレットから「dff（Dフリップフロップ）」を選択し、中央（4行目・6列目あたり）に配置します。",
      "データ入力スイッチD（3行目・4列目）の出力を、DFFの左入力（D）につなぎます。",
      "クロック入力スイッチCLK（6行目・4列目）の出力を、DFFの下入力（CLK）につなぎます。",
      "DFFの右出力（Q）を、LED(Q)（4行目・9列目）につなぎます。",
      "「じっこう」後、DをONにしただけではLEDは点灯せず、CLKをONにした瞬間にLEDが点灯（記憶保持）することを確認してください。",
    ],
  },
  {
    id: 17,
    title: "1/2分周回路 (Frequency Divider)",
    kanaTitle: "ちかちかをおそくする (分周)",
    description: "クロック信号がONになるたびに状態が反転し、元のクロックの半分の点滅速度（2分周）で光る回路を作ってください。DFFとNOTを使用します。",
    kanaDescription: "時計のピコピコと同じタイミングで、ONとOFFがかわるようにしよう。点滅が半分のスピードになるよ。",
    availableParts: ["wire", "not", "dff"],
    initialGrid: stage17Grid,
    goal: {
      type: "logic_verify",
      verify: (grid: Cell[][]): boolean => {
        const clocks = getSortedFixedParts(grid, "clock");
        const leds = getSortedFixedParts(grid, "led");
        if (clocks.length !== 1 || leds.length !== 1) return false;

        const clk = clocks[0];
        const led = leds[0];

        // 状態遷移テスト
        let tempGrid = grid.map((row) => row.map((cell) => ({ ...cell, dffState: false, prevClk: false })));

        // クロック立ち上がり1回目 ➔ LEDはONになるはず
        tempGrid[clk.y][clk.x].powered = true;
        let sim = simulateCircuit(tempGrid);
        const firstLedState = sim[led.y][led.x].powered;

        // クロック立ち下がり ➔ LED状態は維持
        tempGrid = sim.map((row) => row.map((cell) => ({ ...cell })));
        tempGrid[clk.y][clk.x].powered = false;
        sim = simulateCircuit(tempGrid);
        if (sim[led.y][led.x].powered !== firstLedState) return false;

        // クロック立ち上がり2回目 ➔ LED状態は反転(OFF)するはず
        tempGrid = sim.map((row) => row.map((cell) => ({ ...cell })));
        tempGrid[clk.y][clk.x].powered = true;
        sim = simulateCircuit(tempGrid);
        if (sim[led.y][led.x].powered === firstLedState) return false;

        return true;
      },
    },
    hint: [
      "DFFの出力(Q)を「NOTゲート」に通し、その反転した信号をDFFの入力(D)に戻す「帰還回路」を作るよ。",
      "クロック発振器の信号はDFFの下（CLK）につなごう。",
      "DFFの右(Q)から出力された電気を分岐させて、左(D)へつなぐ途中にNOTゲートを1枚挟めば完成だよ！",
    ],
    solutionSteps: [
      "パレットから「dff（Dフリップフロップ）」と「not（NOTゲート）」を選択します。",
      "グリッド中央（例：DFFを4行目・6列目）に配置し、固定クロックCLKの右出力をDFFの下入力（CLK）へ電線で接続します。",
      "DFFの右出力（Q）から、LED(Q)（4行目・9列目）へ接続します。",
      "Q出力の線上から分岐電線を引き、左方向へ戻し、途中に「not（NOTゲート）」を挟んで、DFFの左入力（D）へ帰還させます。",
      "「じっこう」後、クロックの点滅周期に対して、LEDの点滅速度が半分（2倍の長さでON/OFFを繰り返す状態）になっていることを確認します。",
    ],
  },
  {
    id: 18,
    title: "2ビットバイナリカウンタ (2-bit Counter)",
    kanaTitle: "2進数のカウンターをつくろう",
    description: "クロックのチクタクに合わせて、LED0(Q0、上のLED)とLED1(Q1、下のLED)が、00 ➔ 01 ➔ 10 ➔ 11 ➔ 00 と自動でカウントアップしていく2進数カウンター回路を設計してください。",
    kanaDescription: "クロックに合わせて、上のLED(Q0)と下のLED(Q1)が、00→01→10→11と2進数で数をかぞえていく機械を作ろう。",
    availableParts: ["wire", "not", "dff"],
    initialGrid: stage18Grid,
    goal: {
      type: "logic_verify",
      verify: (grid: Cell[][]): boolean => {
        const clocks = getSortedFixedParts(grid, "clock");
        const leds = getSortedFixedParts(grid, "led");
        if (clocks.length !== 1 || leds.length !== 2) return false;

        const clk = clocks[0];
        const ledQ0 = leds[0]; // 上 (1bit目)
        const ledQ1 = leds[1]; // 下 (2bit目)

        let tempGrid = grid.map((row) => row.map((cell) => ({ ...cell, dffState: false, prevClk: false })));

        // 状態遷移: 00 -> 01 -> 10 -> 11 -> 00
        const expectedStates = [
          { q0: false, q1: false }, // 初期状態
          { q0: true,  q1: false }, // CLK 1回目 (立ち上がり後)
          { q0: false, q1: true  }, // CLK 2回目
          { q0: true,  q1: true  }, // CLK 3回目
          { q0: false, q1: false }, // CLK 4回目 (オーバーフロー)
        ];

        // 初期値チェック
        let sim = simulateCircuit(tempGrid);
        if (sim[ledQ0.y][ledQ0.x].powered !== expectedStates[0].q0 || sim[ledQ1.y][ledQ1.x].powered !== expectedStates[0].q1) {
          return false;
        }

        // 4クロックティックのシミュレーション検証
        for (let t = 1; t <= 4; t++) {
          // CLK を ON にする (立ち上がり)
          tempGrid = sim.map((row) => row.map((cell) => ({ ...cell })));
          tempGrid[clk.y][clk.x].powered = true;
          sim = simulateCircuit(tempGrid);
          
          if (sim[ledQ0.y][ledQ0.x].powered !== expectedStates[t].q0 || sim[ledQ1.y][ledQ1.x].powered !== expectedStates[t].q1) {
            return false;
          }

          // CLK を OFF にする
          tempGrid = sim.map((row) => row.map((cell) => ({ ...cell })));
          tempGrid[clk.y][clk.x].powered = false;
          sim = simulateCircuit(tempGrid);
        }

        return true;
      },
    },
    hint: [
      "1bit目のQ0は、クロックごとに反転する分周回路(Stage 17)と同じ構成にするよ。",
      "2bit目のQ1は、1bit目の出力Q0が立ち下がる（あるいは反転したQ0バーが立ち上がる）タイミングで動作させればいいよ。",
      "つまり、Q0の出力をNOTゲートで反転した信号を、2つ目のDFFのCLK入力につなぎ、その2つ目のDFFも同様にQとDの間にNOTゲートを挟んで帰還させれば2進カウンタになるよ！",
    ],
    solutionSteps: [
      "1/2分周回路（Stage 17）を2段階につなぐことで、2進数でカウントアップする回路を構成します。",
      "1. 1桁目(Q0): クロック信号を1つ目のDFF_0の下入力(CLK)につなぎます。DFF_0の右出力(Q)を上のLED(Q0)へつなぎつつ、NOTゲートを通して自身のD入力(左)に帰還させます。",
      "2. 2桁目(Q1): 1つ目のDFF_0の出力信号（またはNOTの出力信号）を、2つ目のDFF_1の下入力(CLK)につなぎます。※この検証コード上はQ0立ち下がり（=NOT Q0立ち上がり）で動作させるため、Q0出力をNOTゲートに通したものをDFF_1のCLKに接続します。",
      "3. 2つ目のDFF_1の右出力(Q)を下のLED(Q1)へつなぎつつ、もう一つのNOTゲートを通して自身のD入力(左)に帰還させます。",
      "「じっこう」後、LEDの表示が「00」➔「01」➔「10」➔「11」➔「00」と規則的にカウントアップしていくのを確認してください。",
    ],
  },
  {
    id: 19,
    title: "2ビットレジスタ (2-bit Register)",
    kanaTitle: "2ケタをおぼえる保管庫 (レジスタ)",
    description: "Writeスイッチ(下、CLK)をONにした瞬間に、データスイッチD0、D1(左)の状態を読み込んで記憶し、LED0、LED1(右)へ出力し続ける2ビットレジスタ回路を作ってください。",
    kanaDescription: "Writeスイッチ（下）をONにした瞬間に、2つのデータ（左）を記憶して、右のLEDへ出し続ける保管庫を作ろう。",
    availableParts: ["wire", "dff"],
    initialGrid: stage19Grid,
    goal: {
      type: "logic_verify",
      verify: (grid: Cell[][]): boolean => {
        const switches = getSortedFixedParts(grid, "switch");
        const leds = getSortedFixedParts(grid, "led");
        if (switches.length !== 3 || leds.length !== 2) return false;

        const swD0 = switches[0];
        const swD1 = switches[1];
        const swWrite = switches[2];
        const ledQ0 = leds[0];
        const ledQ1 = leds[1];

        // テストデータパターン
        const testData = [
          { d0: true,  d1: false },
          { d0: false, d1: true  },
          { d0: true,  d1: true  },
        ];

        let tempGrid = grid.map((row) => row.map((cell) => ({ ...cell, dffState: false, prevClk: false })));

        for (const data of testData) {
          // 1. データをセットするが、まだ書込みは行わない
          tempGrid[swD0.y][swD0.x].switchOn = data.d0; tempGrid[swD0.y][swD0.x].powered = data.d0;
          tempGrid[swD1.y][swD1.x].switchOn = data.d1; tempGrid[swD1.y][swD1.x].powered = data.d1;
          tempGrid[swWrite.y][swWrite.x].switchOn = false; tempGrid[swWrite.y][swWrite.x].powered = false;
          let sim = simulateCircuit(tempGrid);

          // Q出力はまだ更新されないはず
          
          // 2. WriteをONにする (書込み!)
          tempGrid = sim.map((row) => row.map((cell) => ({ ...cell })));
          tempGrid[swWrite.y][swWrite.x].switchOn = true; tempGrid[swWrite.y][swWrite.x].powered = true;
          sim = simulateCircuit(tempGrid);

          // Qが更新されたかチェック
          if (sim[ledQ0.y][ledQ0.x].powered !== data.d0 || sim[ledQ1.y][ledQ1.x].powered !== data.d1) {
            return false;
          }

          // 3. WriteをOFFに戻し、Dを無効にしても、記憶が残っているか
          tempGrid = sim.map((row) => row.map((cell) => ({ ...cell })));
          tempGrid[swWrite.y][swWrite.x].switchOn = false; tempGrid[swWrite.y][swWrite.x].powered = false;
          tempGrid[swD0.y][swD0.x].switchOn = false; tempGrid[swD0.y][swD0.x].powered = false;
          tempGrid[swD1.y][swD1.x].switchOn = false; tempGrid[swD1.y][swD1.x].powered = false;
          sim = simulateCircuit(tempGrid);

          if (sim[ledQ0.y][ledQ0.x].powered !== data.d0 || sim[ledQ1.y][ledQ1.x].powered !== data.d1) {
            return false;
          }
        }

        return true;
      },
    },
    hint: [
      "DFFパーツを2つ並べて配置しよう。",
      "Writeスイッチの信号を分岐させて、両方のDFFの下側(CLK入力)に同時に供給するよ。",
      "D0を1つ目のDFFのDに、D1を2つ目のDFFのDに繋ぎ、それぞれのQを対応するLEDに配線しよう！",
    ],
    solutionSteps: [
      "「dff（Dフリップフロップ）」を2つ、中央付近に縦に並べて配置します。",
      "下のWriteスイッチ（7行目・4列目）から分岐電線を伸ばし、両方のDFFの下入力（CLK）に接続します。",
      "入力スイッチD0（2行目・4列目）の右から電線を引き、上のDFFの左入力（D）に接続します。",
      "入力スイッチD1（4行目・4列目）の右から電線を引き、下のDFFの左入力（D）に接続します。",
      "上のDFFの右出力（Q）を上のLED(Q0)（3行目・9列目）に、下のDFFの右出力（Q）を下のLED(Q1)（6行目・9列目）にそれぞれ接続します。",
      "「じっこう」後、D0, D1を設定した状態でWriteを一度ON➔OFFすると、その値がレジスタに記憶されLEDに出力され続けることを確認します。",
    ],
  },
  {
    id: 20,
    title: "小型CPU演算部 (ALU / 1-bit ALU)",
    kanaTitle: "たし算とひき算の切り替え機",
    description: "モードスイッチ Mode (0のとき加算, 1のとき減算) に応じて、スイッチAとBの「足し算（半加算器）」と「引き算（半減算器）」を切り替えて結果Result S（上のLED）に出力し、最上位桁の繰り上がり/借り(Carry/Borrow、下のLED)も正しく出力する1bit CPU演算回路(ALU)を構築してください。",
    kanaDescription: "ModeスイッチがOFFなら「たしざん」、ONなら「ひきざん」に計算を切り替えて、答え（上）と、くりあがり/借り（下）を出す最強の計算回路を作ろう！",
    availableParts: ["wire", "and", "or", "not", "xor"],
    initialGrid: stage20Grid,
    goal: {
      type: "logic_verify",
      verify: (grid: Cell[][]): boolean => {
        const switches = getSortedFixedParts(grid, "switch");
        const leds = getSortedFixedParts(grid, "led");
        if (switches.length !== 3 || leds.length !== 2) return false;

        const swA = switches[0];
        const swB = switches[1];
        const swMode = switches[2];
        const ledS = leds[0]; // 上
        const ledCoBo = leds[1]; // 下

        // ALU 加減算全パターン検証
        // Mode=0 (加算): S = A ^ B, Carry = A & B
        // Mode=1 (減算): S = A ^ B, Borrow = ~A & B
        for (let mode = 0; mode <= 1; mode++) {
          for (let a = 0; a <= 1; a++) {
            for (let b = 0; b <= 1; b++) {
              let expectedS = (a ^ b) === 1;
              let expectedCoBo = false;
              if (mode === 0) {
                expectedCoBo = (a & b) === 1; // 加算のキャリー
              } else {
                expectedCoBo = (!a && b); // 減算のボロー
              }

              const tempGrid = grid.map((row) => row.map((cell) => ({ ...cell })));
              tempGrid[swA.y][swA.x].switchOn = a === 1;
              tempGrid[swA.y][swA.x].powered = a === 1;
              tempGrid[swB.y][swB.x].switchOn = b === 1;
              tempGrid[swB.y][swB.x].powered = b === 1;
              tempGrid[swMode.y][swMode.x].switchOn = mode === 1;
              tempGrid[swMode.y][swMode.x].powered = mode === 1;

              const simulated = simulateCircuit(tempGrid);
              if (
                simulated[ledS.y][ledS.x].powered !== expectedS ||
                simulated[ledCoBo.y][ledCoBo.x].powered !== expectedCoBo
              ) {
                return false;
              }
            }
          }
        }
        return true;
      },
    },
    hint: [
      "加算の答えと減算の答えは、どちらも『A XOR B』で同じになるよ！なので、Result S(上)にはAとBのXORを直結しよう。",
      "違いは繰り上がり(A AND B)と借り((NOT A) AND B)だね。Modeが0の時は前者を、1の時は後者を選択して出力(下)へ送るようにするよ。",
      "『Modeが0のとき(NOT Mode) かつ 加算繰り上がり』『Modeが1のとき かつ 減算借り』の2つのANDを作り、それをORゲートで束ねて下のLEDにつなげば加減算ALUが完成するよ！",
    ],
    solutionSteps: [
      "加減算結果 S と、キャリー/ボローの切り替えロジックを構成します。",
      "1. 結果 S (上): 加算と減算の答えは共に XOR であるため、スイッチAとBを「xor」に通し、その出力を上のLED(S)に直結します。",
      "2. 加算繰り上がり: AとBを「and」に入力し、その出力と Mode の反転信号（ModeをNOTに通したもの）を「and」に入力します。これで『Mode=0 のときの加算繰り上がり』を抽出します。",
      "3. 減算借り: Aの反転信号(NOT A)とBを「and」に入力し、その出力と Mode の直通信号を「and」に入力します。これで『Mode=1 のときの減算借り』を抽出します。",
      "4. 切り替え出力: 上記2つのANDの出力を「or」に入力し、その出力を下のLED(Co)に接続します。",
      "「じっこう」後、Mode=0 のときは通常の足し算（半加算器）、Mode=1 のときは引き算（A-Bの半減算器）として正しく機能することを確認しましょう。",
    ],
  },
];
