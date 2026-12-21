import type {
  AttackType,
  ControlResumeState,
  ControlType,
  EncounterStage,
  EnhanceTier,
  PlayerState,
  SkillType
} from "./constants";

export const ROOM_NAME = "catfight";

export interface CooldownsSnapshot {
  light: number;
  heavy: number;
  haqi: number;
  laowu: number;
}

export interface ControlSnapshot {
  type: ControlType;
  until: number;
  sourceId: string;
  resumeState: ControlResumeState;
}

export interface AttackSnapshot {
  type: AttackType;
  seq: number;
  dirX: number;
  dirY: number;
  windupEnd: number;
  backswingEnd: number;
  enhancedTier: EnhanceTier;
}

export interface SkillSnapshot {
  type: SkillType;
  windupEnd: number;
  backswingEnd: number;
}

export interface PlayerSnapshot {
  id: string;
  name: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  dirX: number;
  dirY: number;
  state: PlayerState;
  hp: number;
  qi: number;
  dead: boolean;
  connected: boolean;
  encounterId: string | null;
  grappleId: string | null;
  control: ControlSnapshot | null;
  enhancedTier: EnhanceTier;
  cooldowns: CooldownsSnapshot;
  attack: AttackSnapshot | null;
  skill: SkillSnapshot | null;
  comboCount: number;
  comboRemainingMs: number;
  comboPaused: boolean;
  invulnUntil: number;
  respawnAt: number | null;
  detachEnd: number | null;
  readyQuarrel: boolean;
  readyBattle: boolean;
  encounterConfirm: boolean;
  isInitiator: boolean;
  puffScale: number;
}

export interface GrappleSnapshot {
  id: string;
  a: string;
  b: string;
  startAt: number;
  endAt: number;
  clickA: number;
  clickB: number;
  cap: number;
}

export interface EncounterSnapshot {
  id: string;
  a: string;
  b: string;
  stage: EncounterStage;
  stageEndsAt: number;
  initiatorId: string;
  confirmA: boolean;
  confirmB: boolean;
  readyA: boolean;
  readyB: boolean;
  grapple: GrappleSnapshot | null;
}

export interface SnapshotMessage {
  serverTime: number;
  selfId: string;
  players: PlayerSnapshot[];
  encounter: EncounterSnapshot | null;
  room: { players: number; max: number };
}

export interface PongMessage {
  clientTime: number;
  serverTime: number;
}

export type ServerEventKind =
  | "toast"
  | "hit"
  | "interrupt"
  | "laowu_hit"
  | "grapple_start"
  | "grapple_end"
  | "ko"
  | "respawn"
  | "emote";

export interface ServerEvent {
  kind: ServerEventKind;
  /** 直接接收者；为空则按坐标做 AOI 广播。 */
  to?: string[];
  from?: string;
  targetId?: string;
  damage?: number;
  heavy?: boolean;
  text?: string;
  x?: number;
  y?: number;
  tie?: boolean;
  winnerId?: string;
  loserId?: string;
  reason?: string;
}

export interface ClientMessageMap {
  moveInput: { seq: number; x: number; y: number };
  encounterReq: { seq: number; targetId: string };
  encounterRes: { seq: number; encounterId: string; accept: boolean };
  scareConfirm: { seq: number; encounterId: string };
  battleConfirm: { seq: number; encounterId: string };
  neiTap: { seq: number; clientTime?: number };
  haqi: { seq: number };
  laowu: { seq: number };
  enhance: { seq: number; tier: number };
  attack: { seq: number; type: AttackType; dirX: number; dirY: number; clientTime?: number };
  grappleClick: { seq: number; grappleId: string; clientTime: number };
  leave: { seq: number };
  detach: { seq: number };
  emote: { seq: number; text: string };
  ping: { clientTime: number };
}

export type ClientMessageName = keyof ClientMessageMap;

export type ClientMessage<K extends ClientMessageName = ClientMessageName> = {
  type: K;
} & ClientMessageMap[K];
