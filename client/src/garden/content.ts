import { GARDEN_RULES } from "./rules";

export type PatternId = "tabby" | "cow" | "calico" | "solid";
export type AccessoryId = "none" | "collar" | "strawhat" | "sunglasses" | "backpack" | "scarf";
export type TailId = "long" | "short";
export type EarId = "normal" | "tall";

export interface Appearance {
  name: string;
  fur: string;
  pattern: PatternId;
  eye: string;
  accessory: AccessoryId;
  size: number;
  tail: TailId;
  ears: EarId;
}

export interface Option<T> {
  value: T;
  label: string;
}

export interface ColorOption {
  value: string;
  label: string;
}

export const FUR_COLORS: ColorOption[] = [
  { value: "#f1e2c8", label: "奶油白" },
  { value: "#e89a52", label: "橘子汽水" },
  { value: "#a56c45", label: "焦糖狸花" },
  { value: "#8c929c", label: "水泥灰" },
  { value: "#3b3532", label: "煤球黑" },
  { value: "#f7f1e7", label: "云朵白" }
];

export const EYE_COLORS: ColorOption[] = [
  { value: "#e8b53f", label: "琥珀" },
  { value: "#73bf6b", label: "薄荷绿" },
  { value: "#66a9e8", label: "湖水蓝" },
  { value: "#c96d3d", label: "铜橙" }
];

export const PATTERN_OPTIONS: Option<PatternId>[] = [
  { value: "tabby", label: "虎斑" },
  { value: "cow", label: "奶牛" },
  { value: "calico", label: "三花" },
  { value: "solid", label: "纯色" }
];

export const ACCESSORY_OPTIONS: Option<AccessoryId>[] = [
  { value: "none", label: "不戴" },
  { value: "collar", label: "项圈" },
  { value: "strawhat", label: "草帽" },
  { value: "sunglasses", label: "墨镜" },
  { value: "backpack", label: "小书包" },
  { value: "scarf", label: "红围巾" }
];

export const SIZE_OPTIONS: Option<number>[] = [
  { value: 0.9, label: "小巧" },
  { value: 1, label: "标准" },
  { value: 1.1, label: "壮实" }
];

export const TAIL_OPTIONS: Option<TailId>[] = [
  { value: "long", label: "长尾" },
  { value: "short", label: "短尾" }
];

export const EAR_OPTIONS: Option<EarId>[] = [
  { value: "normal", label: "标准耳" },
  { value: "tall", label: "大耳朵" }
];

export const DEFAULT_APPEARANCE: Appearance = {
  name: "小橘",
  fur: "#e89a52",
  pattern: "tabby",
  eye: "#e8b53f",
  accessory: "collar",
  size: 1,
  tail: "long",
  ears: "normal"
};

export interface CatNpcDef {
  id: string;
  name: string;
  title: string;
  quote: string;
  fur: string;
  pattern: PatternId;
  eye: string;
  accessory: AccessoryId;
  size: number;
  tail: TailId;
  ears: EarId;
  home: [number, number];
  /** 0.6 = 慢性子，1.4 = 上来就干 */
  aggression: number;
  /** 0–1：影响哈气反应和缠斗手速 */
  skill: number;
  /** 0–1：念经（内个）偏好 */
  chantPreference: number;
  /** 0–1：低血时嚼口香糖的倾向 */
  healer: number;
}

/**
 * 猫 NPC 的名字均为本项目原创，不使用参考视频里的“小基米 / 隔壁老王 / 油条32”。
 */
export const NPC_CAT_DEFS: CatNpcDef[] = [
  {
    id: "peilian",
    name: "陪练猫",
    title: "广场常驻陪练 · 新人友好",
    quote: "来嘛，先学哈气，再学还手。",
    fur: "#969ca7",
    pattern: "tabby",
    eye: "#e8b53f",
    accessory: "none",
    size: 1,
    tail: "long",
    ears: "normal",
    home: [2, 21],
    aggression: 0.68,
    skill: 0.25,
    chantPreference: 0.22,
    healer: 0.22
  },
  {
    id: "louzhang",
    name: "楼长橘",
    title: "榕树广场话事猫",
    quote: "面子不是给的，是拍出来的。",
    fur: "#e89a52",
    pattern: "tabby",
    eye: "#e8b53f",
    accessory: "collar",
    size: 1.04,
    tail: "long",
    ears: "normal",
    home: [-4, 4],
    aggression: 0.88,
    skill: 0.38,
    chantPreference: 0.48,
    healer: 0.35
  },
  {
    id: "meiqiu",
    name: "三单元煤球",
    title: "夜间巡逻队队长",
    quote: "你瞅啥？我瞅你咋地？",
    fur: "#3b3532",
    pattern: "solid",
    eye: "#e8b53f",
    accessory: "none",
    size: 0.96,
    tail: "long",
    ears: "normal",
    home: [9, 28],
    aggression: 1.08,
    skill: 0.46,
    chantPreference: 0.55,
    healer: 0.42
  },
  {
    id: "ahuang",
    name: "车棚阿黄",
    title: "面包车看护员",
    quote: "这片车位，归我管。",
    fur: "#d4a85f",
    pattern: "cow",
    eye: "#c96d3d",
    accessory: "backpack",
    size: 1.02,
    tail: "short",
    ears: "normal",
    home: [33, 26],
    aggression: 0.95,
    skill: 0.34,
    chantPreference: 0.36,
    healer: 0.38
  },
  {
    id: "kuaidi",
    name: "快递柜常客",
    title: "纸箱鉴赏家",
    quote: "纸箱不咬人，但我会。",
    fur: "#f0e4d1",
    pattern: "cow",
    eye: "#66a9e8",
    accessory: "sunglasses",
    size: 1,
    tail: "long",
    ears: "normal",
    home: [42, -15],
    aggression: 0.78,
    skill: 0.55,
    chantPreference: 0.42,
    healer: 0.5
  },
  {
    id: "dun",
    name: "花坛墩墩",
    title: "花坛压边大师",
    quote: "别挤，我的肚子没有挪窝键。",
    fur: "#f3e8d8",
    pattern: "calico",
    eye: "#73bf6b",
    accessory: "collar",
    size: 1.1,
    tail: "short",
    ears: "normal",
    home: [-20, 38],
    aggression: 0.64,
    skill: 0.32,
    chantPreference: 0.3,
    healer: 0.55
  },
  {
    id: "zhexue",
    name: "车顶哲学家",
    title: "喜欢站高处的猫",
    quote: "万物皆可猫抓板。",
    fur: "#8c929c",
    pattern: "tabby",
    eye: "#e8b53f",
    accessory: "strawhat",
    size: 1,
    tail: "long",
    ears: "normal",
    home: [32, 31],
    aggression: 0.58,
    skill: 0.64,
    chantPreference: 0.58,
    healer: 0.48
  },
  {
    id: "banban",
    name: "广场舞跟班",
    title: "音响旁的节奏猫",
    quote: "动次打次，爪子跟上。",
    fur: "#a56c45",
    pattern: "tabby",
    eye: "#73bf6b",
    accessory: "none",
    size: 0.95,
    tail: "long",
    ears: "tall",
    home: [13, 13],
    aggression: 0.9,
    skill: 0.41,
    chantPreference: 0.4,
    healer: 0.3
  },
  {
    id: "baoan",
    name: "小卖部保安",
    title: "火腿肠守护者",
    quote: "先证明你不是来偷火腿肠的。",
    fur: "#f7f1e7",
    pattern: "solid",
    eye: "#66a9e8",
    accessory: "sunglasses",
    size: 1.02,
    tail: "long",
    ears: "normal",
    home: [-13, 27],
    aggression: 0.82,
    skill: 0.5,
    chantPreference: 0.46,
    healer: 0.36
  }
];

export type ResidentStyle = "grandpa" | "auntie" | "delivery" | "courier" | "shopkeeper" | "whiteRobe" | "walker";

export interface ResidentDef {
  id: string;
  name: string;
  title: string;
  style: ResidentStyle;
  home: [number, number];
  patrolRadius: number;
  shirt: string;
  pants: string;
}

export const RESIDENT_DEFS: ResidentDef[] = [
  {
    id: "grandpa",
    name: "纳凉大爷",
    title: "榕树广场 · 资深乘凉选手",
    style: "grandpa",
    home: [-14, 17],
    patrolRadius: 4,
    shirt: "#e6dcc8",
    pants: "#4d5966"
  },
  {
    id: "auntieA",
    name: "广场舞大妈",
    title: "音响一开，谁也不爱",
    style: "auntie",
    home: [8, 15],
    patrolRadius: 4.5,
    shirt: "#e56f8d",
    pants: "#5a3d4a"
  },
  {
    id: "auntieB",
    name: "遛弯阿姨",
    title: "篮球场边的情报中心",
    style: "auntie",
    home: [33, 13],
    patrolRadius: 5,
    shirt: "#67b28f",
    pants: "#3f4c5b"
  },
  {
    id: "delivery",
    name: "外卖小哥",
    title: "电瓶车还没熄火",
    style: "delivery",
    home: [20, 48],
    patrolRadius: 4.5,
    shirt: "#f1bc30",
    pants: "#2d3c4a"
  },
  {
    id: "courier",
    name: "快递小哥",
    title: "快递柜附近常住人口",
    style: "courier",
    home: [41, -21],
    patrolRadius: 4,
    shirt: "#3d77b9",
    pants: "#2d3c4a"
  },
  {
    id: "shopkeeper",
    name: "小卖部老板",
    title: "什么都有，就是没有赊账",
    style: "shopkeeper",
    home: [-16, 35],
    patrolRadius: 2.5,
    shirt: "#c96b4b",
    pants: "#463f3a"
  },
  {
    id: "whiteRobe",
    name: "白衣居士",
    title: "精神状态：深不可测",
    style: "whiteRobe",
    home: [0, 55],
    patrolRadius: 8,
    shirt: "#f2f0e9",
    pants: "#e7e3d8"
  },
  {
    id: "walker",
    name: "遛狗大叔",
    title: "柯基的专职铲屎官",
    style: "walker",
    home: [22, 38],
    patrolRadius: 6,
    shirt: "#7f9a6a",
    pants: "#4a4f58"
  }
];

export interface ResidentReaction {
  id: "kick" | "give" | "happy" | "dance" | "flee" | "angry" | "callCats" | "bless" | "red";
  weight: number;
  mental: string;
  line: string;
}

export const REACTIONS: Record<ResidentStyle, ResidentReaction[]> = {
  grandpa: [
    { id: "kick", weight: 0.2, mental: "正在活动筋骨", line: "大爷抬腿就是一脚：“去去去，别耽误我下棋！”" },
    { id: "give", weight: 0.26, mental: "想喂你", line: "大爷从兜里摸出半根火腿肠：“瘦了。”" },
    { id: "happy", weight: 0.22, mental: "笑得很有节奏", line: "大爷笑得蒲扇直抖：“这猫还会哈气！”" },
    { id: "red", weight: 0.17, mental: "已红温", line: "大爷把棋盘一拍：“我让你哈！”" },
    { id: "callCats", weight: 0.15, mental: "准备摇猫", line: "大爷朝树荫下喊了一嗓子：“楼长！有人砸场子！”" }
  ],
  auntie: [
    { id: "dance", weight: 0.34, mental: "正在等下一拍", line: "大妈当场扭了一段：“来，跟姐跳！”" },
    { id: "happy", weight: 0.2, mental: "已笑出鹅叫", line: "大妈笑到音响都破音了。" },
    { id: "kick", weight: 0.14, mental: "准备踢你一脚", line: "大妈小碎步上前：“别碰我音响！”" },
    { id: "give", weight: 0.12, mental: "想喂你", line: "大妈塞给你一块小饼干：“会哈气的小猫有零食。”" },
    { id: "callCats", weight: 0.12, mental: "准备摇猫", line: "大妈对着花坛喊：“墩墩！出来评评理！”" },
    { id: "flee", weight: 0.08, mental: "被吓了一跳", line: "大妈拎着音响退了两步，又觉得没面子。" }
  ],
  delivery: [
    { id: "give", weight: 0.42, mental: "手上正好有吃的", line: "外卖小哥从保温箱里摸出个鸡腿：“别给差评啊。”" },
    { id: "flee", weight: 0.18, mental: "还有三单要超时", line: "外卖小哥边跑边喊：“猫哥让让！”" },
    { id: "kick", weight: 0.14, mental: "正在赶时间", line: "外卖小哥脚尖一点，你起飞了。" },
    { id: "red", weight: 0.14, mental: "已红温", line: "外卖小哥看了一眼倒计时，脸都绿了。" },
    { id: "happy", weight: 0.12, mental: "发现新乐子", line: "外卖小哥掏出手机：“这猫成精了。”" }
  ],
  courier: [
    { id: "give", weight: 0.32, mental: "准备拆箱", line: "快递小哥塞给你一小袋冻干：“赠品，不算钱。”" },
    { id: "kick", weight: 0.2, mental: "纸箱不能挠", line: "快递小哥护着包裹，一脚下意识就出去了。" },
    { id: "happy", weight: 0.2, mental: "已经笑麻了", line: "快递小哥笑得扫码枪都拿反了。" },
    { id: "red", weight: 0.16, mental: "已红温", line: "快递小哥把三轮车锁一拧：“今天谁都别想下班。”" },
    { id: "flee", weight: 0.12, mental: "快递柜还没关", line: "快递小哥头也不回地冲向了快递柜。" }
  ],
  shopkeeper: [
    { id: "give", weight: 0.36, mental: "想做你生意", line: "小卖部老板扔来一根淀粉肠：“开业大酬宾。”" },
    { id: "kick", weight: 0.2, mental: "正在护货架", line: "老板一脚把门口的纸箱踢飞，你顺势被送走了。" },
    { id: "red", weight: 0.2, mental: "已红温", line: "老板把计算器拍得啪啪响：“这猫又来拆台！”" },
    { id: "happy", weight: 0.24, mental: "看热闹不嫌事大", line: "老板笑得直拍柜台：“表演一个，给你免单。”" }
  ],
  whiteRobe: [
    { id: "bless", weight: 0.4, mental: "深不可测", line: "白衣居士点点头：“你这一哈，有慧根。”" },
    { id: "happy", weight: 0.2, mental: "已经看开了", line: "白衣居士笑了笑，衣角被风吹得很有戏。" },
    { id: "give", weight: 0.2, mental: "想喂你", line: "白衣居士递来一块小鱼干：“缘。”" },
    { id: "kick", weight: 0.2, mental: "在人间修行", line: "白衣居士抬脚轻点，你被一股神秘力量送走了。" }
  ],
  walker: [
    { id: "give", weight: 0.28, mental: "想喂你", line: "遛狗大叔掏出狗狗零食：“柯基能吃，你也能吃。”" },
    { id: "happy", weight: 0.24, mental: "笑得狗都懵了", line: "遛狗大叔笑得牵引绳直抖，柯基跟着汪汪叫。" },
    { id: "kick", weight: 0.16, mental: "正在护狗", line: "遛狗大叔下意识一脚：“别吓着我家柯基！”" },
    { id: "flee", weight: 0.16, mental: "狗遛人", line: "柯基拽着牵引绳就跑，大叔被拖出去三米远。" },
    { id: "red", weight: 0.16, mental: "已红温", line: "遛狗大叔把牵引绳往手上一缠：“今天必须说道说道。”" }
  ]
};

// ------------------------------------------------------------ 对手强度（v0.3）
// 旧版 NPC 数值偏高：默认「标准」把 AI 技能 / 进攻 / 反应整体下调约 20%，
// 「轻松」再降一档，「困难」则回到并略高于旧版，给想找虐的猫准备。

export type AiDifficulty = "easy" | "normal" | "hard";

export interface AiTuning {
  label: string;
  hint: string;
  /** 乘到 NPC 的 skill 上（反应速度、哈气概率、缠斗手速）。 */
  skill: number;
  /** 乘到 NPC 的 aggression 上。 */
  aggression: number;
  /** 乘到 NPC 的 healer 上。 */
  healer: number;
  /** 乘到哈气 / 打断反应概率上。 */
  reaction: number;
  /** 乘到 AI 两次行动之间的冷却（>1 更慢）。 */
  cooldown: number;
  /** 一场战斗里对手最多嚼几次口香糖。 */
  healMax: number;
  /** 乘到 NPC 对 NPC 猫猫斗的伤害 / HP 上。 */
  npcDuel: number;
}

export const AI_DIFFICULTY_OPTIONS: { value: AiDifficulty; label: string }[] = [
  { value: "easy", label: "轻松" },
  { value: "normal", label: "标准" },
  { value: "hard", label: "困难" }
];

export const AI_TUNING: Record<AiDifficulty, AiTuning> = {
  easy: {
    label: "轻松",
    hint: "AI 反应慢、不主动出爪，回血最多 1 次 —— 适合先练哈气",
    skill: 0.55,
    aggression: 0.6,
    healer: 0.55,
    reaction: 0.45,
    cooldown: 1.55,
    healMax: 1,
    npcDuel: 0.8
  },
  normal: {
    label: "标准",
    hint: "AI 数值比旧版下调约 20%，会读条、会哈气、会回血",
    skill: 0.8,
    aggression: 0.82,
    healer: 0.75,
    reaction: 0.78,
    cooldown: 1.15,
    healMax: 2,
    npcDuel: 1
  },
  hard: {
    label: "困难",
    hint: "AI 数值高于旧版：出爪更勤、哈气更准、冷却更短",
    skill: 1.15,
    aggression: 1.12,
    healer: 1.1,
    reaction: 1.12,
    cooldown: 0.82,
    healMax: 2,
    npcDuel: 1.15
  }
};

export function moraleGainFor(kind: "q" | "c", lowHunger: boolean, lowEnergy: boolean): number {
  let value = kind === "q" ? GARDEN_RULES.q.morale : GARDEN_RULES.c.morale;
  if (lowHunger) value *= 0.8;
  if (lowEnergy) value *= 0.8;
  return Math.max(1, Math.round(value));
}

/** 生活状态对移动速度的温和惩罚，避免“饿死模拟器”。 */
export function moveSpeedFactor(life: { hunger: number; water: number; energy: number; needLitter: number }): number {
  let factor = 1;
  if (life.hunger < 15) factor *= 0.82;
  if (life.water < 12) factor *= 0.84;
  if (life.energy < 12) factor *= 0.86;
  if (life.needLitter > 92) factor *= 0.92;
  return factor;
}
