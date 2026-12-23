/**
 * 《猫咪打架：幸福花园》3D 联机模式（garden3d）的协议定义。
 * 服务端权威：移动校验、1 秒对视开战、猫猫斗（Q/C/G/X/F/T、缠斗、逃跑）、倒地与复活。
 * 客户端只发送意图（move / action / f / t），服务器在 "snapshot" 里下发权威状态。
 */

export const GARDEN3D_ROOM_NAME = "garden3d";
export const GARDEN3D_MAX_CLIENTS = 12;

export type NetAppearance = {
  fur: string;
  pattern: string;
  eye: string;
  accessory: string;
  size: number;
  tail: string;
  ears: string;
};

export type NetPlayerState = "explore" | "battle" | "down";
export type NetActionType = "q" | "c" | "g" | "x" | "attack" | "heavy";

export interface NetActionSnapshot {
  type: NetActionType;
  /** 秒 */
  t: number;
  duration: number;
  windup: number;
}

export interface NetCooldowns {
  q: number;
  c: number;
  g: number;
  x: number;
}

export interface NetPlayerSnapshot {
  id: string;
  name: string;
  title: string;
  /** 外观只在每个客户端第一次收到该玩家时下发（省流量），之后为 undefined。 */
  appearance?: NetAppearance;
  x: number;
  z: number;
  yaw: number;
  moving: boolean;
  state: NetPlayerState;
  opponentId: string | null;
  hp: number;
  morale: number;
  action: NetActionSnapshot | null;
  stagger: number;
  counterReady: number;
  cooldowns: NetCooldowns;
  downRemaining: number;
}

export interface NetGrappleSnapshot {
  a: string;
  b: string;
  aClicks: number;
  bClicks: number;
  remaining: number;
}

export interface NetBattleSnapshot {
  a: string;
  b: string;
  grapple: NetGrappleSnapshot | null;
  finishing: { winnerId: string; loserId: string; outcome: "win" | "escape" } | null;
}

export interface Garden3DSnapshot {
  serverTime: number;
  selfId: string;
  /** 当前房间的分享码（5 位，创建房间时由服务器生成）。 */
  roomCode?: string;
  players: NetPlayerSnapshot[];
  battle: NetBattleSnapshot | null;
  room: { players: number; max: number };
}

export type Garden3DEventKind =
  | "battle_start"
  | "battle_end"
  | "cast_start"
  | "cast_done"
  | "hit"
  | "haha"
  | "heal"
  | "grapple_start"
  | "grapple_end"
  | "finish_start"
  | "toast";

export interface Garden3DEvent {
  kind: Garden3DEventKind;
  actorId?: string;
  targetId?: string;
  action?: NetActionType;
  damage?: number;
  crit?: boolean;
  heavy?: boolean;
  gain?: number;
  amount?: number;
  winnerId?: string;
  loserId?: string;
  outcome?: "win" | "lose" | "escape" | "draw";
  text?: string;
  tone?: "" | "good" | "bad" | "event";
  tie?: boolean;
  aClicks?: number;
  bClicks?: number;
}

export interface Garden3DMoveMessage {
  x: number;
  z: number;
  yaw: number;
  moving: boolean;
  title?: string;
}

export interface Garden3DActionMessage {
  action: "q" | "c" | "g" | "x";
}

export interface Garden3DPressMessage {
  down: boolean;
}

export interface Garden3DPong {
  clientTime: number;
  serverTime: number;
}

export type Garden3DMessageName = "move" | "action" | "f" | "t" | "ping";
