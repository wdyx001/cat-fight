import * as THREE from "three";
import type { GameAudio, ResidentVoiceAction } from "./audio";
import {
  AI_TUNING,
  DEFAULT_APPEARANCE,
  NPC_CAT_DEFS,
  REACTIONS,
  RESIDENT_DEFS,
  moraleGainFor,
  moveSpeedFactor,
  type AiDifficulty,
  type Appearance,
  type CatNpcDef,
  type ResidentDef
} from "./content";
import { CatModel, DogModel, HumanModel, type CatPose, type DogPose, type HumanAction, type HumanAmbient } from "./models";
import {
  GARDEN_RULES,
  attackDamage,
  clamp,
  clawDamage,
  faceTitle,
  grappleResolve
} from "./rules";
import { clearProfile, defaultProfile, loadProfile, saveProfile, type GardenProfile, type GardenStats } from "./profile";
import type { BattleHudView, Hud, HotkeyView } from "./ui";
import type { GardenNetBridge } from "./netGarden";
import type { Garden3DEvent, Garden3DSnapshot, NetPlayerSnapshot } from "../../../shared/garden3d";
import { Vfx } from "./vfx";
import { World, type Interactable, type LifeEffects } from "./world";
import { getLogicalViewport } from "./viewport";

/** 联机对端玩家（由服务器快照驱动）。 */
interface RemotePlayer {
  id: string;
  name: string;
  title: string;
  model: CatModel;
  pos: THREE.Vector3;
  yaw: number;
  targetYaw: number;
  tx: number;
  tz: number;
  state: "explore" | "battle" | "down";
  moving: boolean;
  actionType: BattleActionType | null;
  stagger: number;
  hp: number;
  morale: number;
  opponentId: string | null;
  grapple: boolean;
  /** 网络插值样本（按本地收到时间排列），用固定延迟重放，吸收隧道抖动。 */
  samples: { t: number; x: number; z: number; yaw: number }[];
  /** 低通后的位移速度，用来判断 walk / idle，避免 moving 标志抖动导致姿势频闪。 */
  smoothSpeed: number;
  /** 当前实际套用的姿势，配合迟滞避免姿势反复切换。 */
  appliedPose: CatPose;
  pendingPose: CatPose | null;
  pendingPoseSince: number;
}

const WALK_SPEED = 4.15;
/** 远端玩家渲染延迟：略大于快照间隔（约 10Hz），可平滑运动、隐藏隧道抖动。 */
const NET_INTERP_MIN_MS = 200;
const NET_INTERP_MAX_MS = 650;
const NET_SAMPLE_LIMIT = 12;
/** idle / walk 切换的迟滞时间。 */
const NET_POSE_HYSTERESIS = 0.16;
const LOOK_SENSITIVITY = 0.00235;
const LIFE_DECAY = { hunger: 0.12, water: 0.15, energy: 0.075, mood: 0.03, needLitter: 0.1 };
const DEFAULT_LIFE = { hunger: 82, water: 78, energy: 88, mood: 70, needLitter: 38 };

type GameState = "menu" | "explore" | "battle" | "down";

interface PlayerLife {
  hunger: number;
  water: number;
  energy: number;
  mood: number;
  needLitter: number;
}

interface BusyInteraction {
  entry: Interactable;
  elapsed: number;
  duration: number;
  pose: CatPose;
}

interface FlightState {
  start: THREE.Vector3;
  end: THREE.Vector3;
  elapsed: number;
  duration: number;
  heading: number;
}

interface PlayerState {
  name: string;
  pos: THREE.Vector3;
  heading: number;
  targetHeading: number;
  model: CatModel;
  life: PlayerLife;
  face: number;
  hp: number;
  busy: BusyInteraction | null;
  flight: FlightState | null;
  moving: boolean;
}

interface NpcNeeds {
  hunger: number;
  water: number;
  energy: number;
}

type NpcGoal = "eat" | "drink" | "sleep";

interface NpcCat {
  def: CatNpcDef;
  model: CatModel;
  home: THREE.Vector3;
  pos: THREE.Vector3;
  yaw: number;
  state: "wander" | "battle" | "down" | "event" | "duel";
  target: THREE.Vector3 | null;
  wanderPause: number;
  gazeTimer: number;
  cooldownUntil: number;
  downTimer: number;
  forcedPose: CatPose | null;
  forcedUntil: number;
  forcePos: THREE.Vector3 | null;
  eventReturn: boolean;
  idlePose: CatPose;
  idlePoseUntil: number;
  goal: NpcGoal | null;
  goalTarget: THREE.Vector3 | null;
  goalEntry: Interactable | null;
  goalTimer: number;
  needs: NpcNeeds;
  emote: string;
  emoteUntil: number;
  face: number;
}

interface DogState {
  model: DogModel;
  pos: THREE.Vector3;
  yaw: number;
  pose: DogPose;
}

interface Resident {
  def: ResidentDef;
  model: HumanModel;
  home: THREE.Vector3;
  pos: THREE.Vector3;
  yaw: number;
  target: THREE.Vector3 | null;
  wanderPause: number;
  action: HumanAction;
  actionUntil: number;
  actionStartedAt: number;
  mental: string;
  mentalUntil: number;
  cooldownUntil: number;
  ambient: HumanAmbient;
  ambientUntil: number;
  dog: DogState | null;
}

/** 两只 NPC 猫之间的“猫猫斗”：先对视 1 秒，再互拍，直到一方被拍趴。 */
interface NpcDuel {
  a: NpcCat;
  b: NpcCat;
  phase: "gaze" | "fight";
  t: number;
  nextHitAt: number;
  attackerIsA: boolean;
  hpA: number;
  hpB: number;
  poseA: CatPose;
  poseB: CatPose;
  poseUntilA: number;
  poseUntilB: number;
  watched: boolean;
  announced: boolean;
}

type BattleActionType = "q" | "c" | "g" | "x" | "attack" | "heavy";

interface BattleAction {
  type: BattleActionType;
  t: number;
  duration: number;
  windup: number;
  resolved: boolean;
}

interface Fighter {
  name: string;
  tag: string;
  isPlayer: boolean;
  model: CatModel;
  hp: number;
  morale: number;
  action: BattleAction | null;
  stagger: number;
  counterReady: number;
  cooldowns: { q: number; c: number; g: number; x: number };
}

interface AiPlan {
  target: BattleAction;
  at: number;
}

interface GrappleState {
  t: number;
  selfClicks: number;
  enemyClicks: number;
  lastSelfClick: number;
  nextEnemyClick: number;
}

interface BattleState {
  npc: NpcCat;
  self: Fighter;
  enemy: Fighter;
  aiCooldown: number;
  aiPlan: AiPlan | null;
  grapple: GrappleState | null;
  grappleCooldown: number;
  escapeHolding: boolean;
  escapeHold: number;
  enemyHeals: number;
  finishing: "win" | "lose" | null;
  finishTimer: number;
}

interface FallingEntry {
  entry: Interactable;
  elapsed: number;
  duration: number;
  startY: number;
}

interface TempHuman {
  model: HumanModel;
  start: THREE.Vector3;
  end: THREE.Vector3;
  elapsed: number;
  duration: number;
  yaw: number;
}

interface TempProp {
  object: THREE.Object3D;
  start: THREE.Vector3;
  end: THREE.Vector3;
  elapsed: number;
  duration: number;
  spin: THREE.Vector3;
}

interface GardenEventDef {
  id: string;
  title: string;
  desc: string;
  run: () => void;
}

function lerpAngle(current: number, target: number, alpha: number): number {
  let diff = (target - current + Math.PI) % (Math.PI * 2);
  if (diff < 0) diff += Math.PI * 2;
  diff -= Math.PI;
  return current + diff * clamp(alpha, 0, 1);
}

function horizontalDistance(a: THREE.Vector3, b: THREE.Vector3): number {
  return Math.hypot(a.x - b.x, a.z - b.z);
}

function npcAppearance(def: CatNpcDef): Appearance {
  return {
    name: def.name,
    fur: def.fur,
    pattern: def.pattern,
    eye: def.eye,
    accessory: def.accessory,
    size: def.size,
    tail: def.tail,
    ears: def.ears
  };
}

function randomFrom<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

/**
 * P0 单机玩法控制器：生活层、对视、战斗、事件、NPC 行为都在这里。
 * 渲染器 / 相机 / 输入绑定在 main.ts，UI 在 ui.ts，场景在 world.ts。
 */
export class Game {
  readonly scene: THREE.Scene;
  readonly world: World;
  readonly ui: Hud;
  readonly audio: GameAudio;
  readonly player: PlayerState;
  readonly npcs: NpcCat[] = [];
  readonly residents: Resident[] = [];

  started = false;
  state: GameState = "menu";
  time = 0;
  battle: BattleState | null = null;
  gazeNpc: NpcCat | null = null;
  gazeLockUntil = 0;
  cameraYaw = Math.PI;
  cameraPitch = 0.28;
  firstPerson = false;
  shake = 0;
  /** 暴击 / 重拍时的短暂顿帧（秒）；不影响游戏内时间计时。 */
  hitStop = 0;
  /** 镜头冲击（0–1），由 main.ts 转成 FOV 与拉近。 */
  camPunch = 0;
  readonly vfx: Vfx;
  readonly duels: NpcDuel[] = [];
  profile: GardenProfile;
  stats: GardenStats;

  /** 单机 NPC 对手强度：轻松 / 标准（默认，旧版数值下调约 20%）/ 困难。 */
  aiDifficulty: AiDifficulty = "normal";

  // ---- 联机模式（garden3d） ----
  online = false;
  readonly remotePlayers = new Map<string, RemotePlayer>();
  private netBridge: GardenNetBridge | null = null;
  private netSelfId = "";
  private netBattle = false;
  private netSnapshot: Garden3DSnapshot | null = null;
  private netLastServerTime = 0;
  private netLastRecvAt = 0;
  private netJitter = 0;
  private netTHold = false;
  private netFDown = false;
  private netLocalEscape = 0;

  private readonly moveKeys = { forward: false, back: false, left: false, right: false };
  private readonly touchMove = { x: 0, y: 0 };
  private fHeld = false;
  private fHoldTime = 0;
  private lastHissAt = -10;
  /** 战斗中玩家手动转视角后，到这一时刻之前不自动把镜头拉回正对对手。 */
  private manualLookUntil = 0;
  /** 走路脚步声节拍。 */
  private footstepAcc = 0;
  private downTimer = 0;
  private lastDownTick = -1;
  private nextEventAt = Number.POSITIVE_INFINITY;
  private nextManualEventAt = 0;
  private nextDuelAt = 24;
  private nextNpcShareAt = 30;
  private nextAmbientAt = 6;
  private lastDuelToastAt = -10;
  private lastEventId = "";
  private readonly eventDefs: GardenEventDef[];
  private readonly fallingEntries: FallingEntry[] = [];
  private readonly tempHumans: TempHuman[] = [];
  private readonly tempProps: TempProp[] = [];
  private readonly warned = { hunger: false, water: false, energy: false, litter: false };
  private hudAcc = 1;
  private mapAcc = 1;
  private readonly tmpProject = new THREE.Vector3();
  private readonly tmpCameraSpace = new THREE.Vector3();
  private readonly tmpVec = new THREE.Vector3();

  constructor(scene: THREE.Scene, world: World, ui: Hud, audio: GameAudio) {
    this.scene = scene;
    this.world = world;
    this.ui = ui;
    this.audio = audio;
    this.vfx = new Vfx(scene);
    this.profile = loadProfile();
    this.stats = this.profile.stats;

    const initialModel = new CatModel(DEFAULT_APPEARANCE);
    this.player = {
      name: DEFAULT_APPEARANCE.name,
      pos: world.spawnPoint.clone(),
      heading: Math.PI,
      targetHeading: Math.PI,
      model: initialModel,
      life: { ...DEFAULT_LIFE },
      face: 20,
      hp: GARDEN_RULES.maxHp,
      busy: null,
      flight: null,
      moving: false
    };
    initialModel.group.position.copy(this.player.pos);
    initialModel.group.rotation.y = this.player.heading;
    this.scene.add(initialModel.group);

    for (const def of NPC_CAT_DEFS) {
      const npc = this.createNpc(def);
      this.npcs.push(npc);
      this.ui.addNameplate(`npc-${def.id}`, "cat", def.name, def.title);
    }
    for (const def of RESIDENT_DEFS) {
      const resident = this.createResident(def);
      this.residents.push(resident);
      this.ui.addNameplate(`resident-${def.id}`, "resident", def.name, def.title);
    }

    this.eventDefs = this.buildEventDefs();
    this.ui.setCareer(this.profile);
  }

  private createNpc(def: CatNpcDef): NpcCat {
    const model = new CatModel(npcAppearance(def));
    let home = new THREE.Vector3(def.home[0], 0, def.home[1]);
    if (this.world.isBlocked(home.x, home.z, 0.45)) {
      home = this.findOpenPoint(def.home[0], def.home[1], 5) ?? this.world.spawnPoint.clone();
    }
    const pos = home.clone();
    model.group.position.copy(pos);
    const yaw = Math.random() * Math.PI * 2;
    model.group.rotation.y = yaw;
    this.scene.add(model.group);
    return {
      def,
      model,
      home,
      pos,
      yaw,
      state: "wander",
      target: null,
      wanderPause: 1 + Math.random() * 3,
      gazeTimer: 0,
      cooldownUntil: 0,
      downTimer: 0,
      forcedPose: null,
      forcedUntil: 0,
      forcePos: null,
      eventReturn: false,
      idlePose: "idle",
      idlePoseUntil: 2 + Math.random() * 4,
      goal: null,
      goalTarget: null,
      goalEntry: null,
      goalTimer: 0,
      needs: {
        hunger: 35 + Math.random() * 50,
        water: 35 + Math.random() * 50,
        energy: 35 + Math.random() * 50
      },
      emote: "",
      emoteUntil: 0,
      face: 20
    };
  }

  private createResident(def: ResidentDef): Resident {
    const model = new HumanModel(def.style, def.shirt, def.pants);
    let home = new THREE.Vector3(def.home[0], 0, def.home[1]);
    if (this.world.isBlocked(home.x, home.z, 0.42)) {
      home = this.findOpenPoint(def.home[0], def.home[1], 4) ?? home;
    }
    const pos = home.clone();
    model.group.position.copy(pos);
    const yaw = Math.random() * Math.PI * 2;
    model.group.rotation.y = yaw;
    this.scene.add(model.group);

    let dog: DogState | null = null;
    if (def.style === "walker") {
      const dogModel = new DogModel();
      const dogPos = new THREE.Vector3(pos.x - Math.sin(yaw) * 1.1, 0, pos.z - Math.cos(yaw) * 1.1);
      if (this.world.isBlocked(dogPos.x, dogPos.z, 0.3)) dogPos.copy(pos);
      dogModel.group.position.copy(dogPos);
      dogModel.group.rotation.y = yaw;
      this.scene.add(dogModel.group);
      dog = { model: dogModel, pos: dogPos, yaw, pose: "idle" };
    }
    return {
      def,
      model,
      home,
      pos,
      yaw,
      target: null,
      wanderPause: 1 + Math.random() * 4,
      action: "none",
      actionUntil: 0,
      actionStartedAt: 0,
      mental: def.title,
      mentalUntil: 0,
      cooldownUntil: 0,
      ambient: "none",
      ambientUntil: 1 + Math.random() * 5,
      dog
    };
  }

  private syncProfile(): void {
    this.profile.face = this.player.face;
    this.profile.stats = this.stats;
    if (this.player.face > this.stats.bestFace) this.stats.bestFace = this.player.face;
    saveProfile(this.profile);
    this.ui.setCareer(this.profile);
  }

  private refreshProfile(): void {
    this.profile = loadProfile();
    this.stats = this.profile.stats;
  }

  /** “重开猫生”：清空本地面子/战绩/称号，外观设置保留。 */
  resetProfile(): void {
    clearProfile();
    this.profile = defaultProfile();
    this.stats = this.profile.stats;
    this.player.face = 20;
    this.syncProfile();
    this.ui.setPlayerInfo(this.player.name, faceTitle(this.player.face), this.player.face);
    this.ui.toast("重开猫生：面子与战绩已清零，你还是小区新面孔。", "", 3600);
    this.pushHud();
  }

  private rebuildPlayerModel(appearance: Appearance): void {
    const old = this.player.model;
    this.scene.remove(old.group);
    old.dispose();
    const model = new CatModel(appearance);
    this.player.model = model;
    model.group.position.copy(this.player.pos);
    model.group.rotation.y = this.player.heading;
    this.scene.add(model.group);
  }

  // ------------------------------------------------------------ 开局

  begin(appearance: Appearance): void {
    if (this.started) return;
    this.started = true;
    this.time = 0;
    this.state = "explore";
    this.battle = null;
    this.gazeNpc = null;
    this.gazeLockUntil = 0;
    this.player.name = appearance.name;
    this.rebuildPlayerModel(appearance);
    this.player.pos.copy(this.world.spawnPoint);
    this.player.pos.y = 0;
    this.player.life = { ...DEFAULT_LIFE };
    this.refreshProfile();
    this.player.face = this.profile.face;
    this.stats = this.profile.stats;
    if (this.stats.bestFace < this.player.face) this.stats.bestFace = this.player.face;
    this.player.hp = GARDEN_RULES.maxHp;
    this.player.busy = null;
    this.player.flight = null;
    this.player.moving = false;
    this.player.heading = Math.PI;
    this.player.targetHeading = Math.PI;
    this.cameraYaw = Math.PI;
    this.cameraPitch = 0.28;
    this.firstPerson = false;
    this.shake = 0;
    this.downTimer = 0;
    this.lastDownTick = -1;
    this.fHeld = false;
    this.fHoldTime = 0;
    this.lastHissAt = -10;
    this.warned.hunger = false;
    this.warned.water = false;
    this.warned.energy = false;
    this.warned.litter = false;
    this.lastEventId = "";
    this.nextEventAt = 25;
    this.nextManualEventAt = 0;
    this.nextDuelAt = 24;
    this.nextNpcShareAt = 30;
    this.nextAmbientAt = 6;
    this.lastDuelToastAt = -10;
    this.hitStop = 0;
    this.camPunch = 0;
    this.vfx.clear();
    this.cancelAllDuels();
    this.world.clearDynamicFood();
    this.clearTemporaryActors();

    for (const npc of this.npcs) {
      npc.state = "wander";
      npc.pos.copy(npc.home);
      npc.pos.y = 0;
      npc.yaw = Math.random() * Math.PI * 2;
      npc.target = null;
      npc.gazeTimer = 0;
      npc.cooldownUntil = 0;
      npc.downTimer = 0;
      npc.forcedPose = null;
      npc.forcedUntil = 0;
      npc.forcePos = null;
      npc.eventReturn = false;
      npc.wanderPause = 1 + Math.random() * 3;
      npc.goal = null;
      npc.goalTarget = null;
      npc.goalEntry = null;
      npc.goalTimer = 0;
      npc.needs = {
        hunger: 35 + Math.random() * 50,
        water: 35 + Math.random() * 50,
        energy: 35 + Math.random() * 50
      };
      npc.emote = "";
      npc.emoteUntil = 0;
      npc.face = 20;
      npc.model.group.visible = true;
      npc.model.group.position.copy(npc.pos);
      npc.model.group.rotation.y = npc.yaw;
    }
    for (const resident of this.residents) {
      resident.pos.copy(resident.home);
      resident.pos.y = 0;
      resident.yaw = Math.random() * Math.PI * 2;
      resident.target = null;
      resident.wanderPause = 1 + Math.random() * 4;
      resident.action = "none";
      resident.actionUntil = 0;
      resident.mental = resident.def.title;
      resident.mentalUntil = 0;
      resident.cooldownUntil = 0;
      resident.ambient = "none";
      resident.ambientUntil = 1 + Math.random() * 5;
      resident.model.group.position.copy(resident.pos);
      resident.model.group.rotation.y = resident.yaw;
      if (resident.dog) {
        const dog = resident.dog;
        dog.pos.set(resident.pos.x - Math.sin(resident.yaw) * 1.1, 0, resident.pos.z - Math.cos(resident.yaw) * 1.1);
        if (this.world.isBlocked(dog.pos.x, dog.pos.z, 0.3)) dog.pos.copy(resident.pos);
        dog.yaw = resident.yaw;
        dog.pose = "idle";
        dog.model.group.position.copy(dog.pos);
        dog.model.group.rotation.y = dog.yaw;
      }
    }

    this.audio.setMusic("explore");
    this.audio.setAmbient(true);

    this.ui.setBattle(null);
    this.ui.setGrapple(null);
    this.ui.setDownOverlay(false);
    this.ui.hideProgressUi();
    this.ui.toast("先干饭、喝水、睡猫窝；盯住别的猫 1 秒就会开打。", "good", 6200);
    this.ui.showCenterBanner("幸福花园", "先过日子，再 1 秒对视开打", "calm", 2400);
    this.pushHud();
  }

  setDifficulty(difficulty: AiDifficulty): void {
    this.aiDifficulty = difficulty;
  }

  /** 对外（联机/名牌/标题）使用的当前称号。 */
  getTitle(): string {
    return faceTitle(this.player.face);
  }

  /** 当前难度下 NPC 的真实技能值（含难度倍率）。 */
  private tunedSkill(def: CatNpcDef): number {
    return clamp(def.skill * AI_TUNING[this.aiDifficulty].skill, 0, 1);
  }

  setMoveKey(direction: "forward" | "back" | "left" | "right", pressed: boolean): void {
    this.moveKeys[direction] = pressed;
  }

  setTouchMove(x: number, y: number): void {
    this.touchMove.x = clamp(x, -1, 1);
    this.touchMove.y = clamp(y, -1, 1);
  }

  /**
   * 转视角：探索 / 战斗都可以自由环绕。
   * - 探索：第三人称俯仰 -0.1~0.9，第一人称 -0.95~0.95；
   * - 战斗：玩家手动转动后 1.6 秒内不自动回正，之后镜头才慢慢转回正对对手；
   * - 倒地 / 菜单不接收。
   */
  look(dx: number, dy: number): void {
    if (!this.started || this.state === "down" || this.state === "menu") return;
    this.cameraYaw -= dx * LOOK_SENSITIVITY;
    if (this.state === "battle" && this.battle) {
      this.cameraPitch = clamp(this.cameraPitch + dy * LOOK_SENSITIVITY, -0.05, 0.85);
      this.manualLookUntil = this.time + 1.6;
      return;
    }
    const minPitch = this.firstPerson ? -0.95 : -0.1;
    const maxPitch = this.firstPerson ? 0.95 : 0.9;
    this.cameraPitch = clamp(this.cameraPitch + dy * LOOK_SENSITIVITY, minPitch, maxPitch);
  }

  /** R 键 / 双击：镜头回正（探索时转回猫背后，战斗中重新正对对手）。 */
  resetCamera(): void {
    if (!this.started || this.state === "down") return;
    this.manualLookUntil = 0;
    if (this.state === "battle" && this.battle) {
      this.cameraPitch = 0.24;
      this.cameraYaw = Math.atan2(this.battle.npc.pos.x - this.player.pos.x, this.battle.npc.pos.z - this.player.pos.z);
      return;
    }
    this.cameraYaw = this.player.heading;
    this.cameraPitch = this.firstPerson ? 0 : 0.28;
  }



  toggleView(): void {
    if (!this.started || this.state === "down") return;
    this.firstPerson = !this.firstPerson;
    const minPitch = this.firstPerson ? -0.95 : -0.1;
    const maxPitch = this.firstPerson ? 0.95 : 0.9;
    this.cameraPitch = clamp(this.cameraPitch, minPitch, maxPitch);
    this.ui.toast(this.firstPerson ? "第一人称：贴地视角。" : "第三人称：跟着猫屁股走。", "", 1800);
  }

  // ------------------------------------------------------------ 输入动作

  actionDown(action: string): void {
    if (!this.started) return;
    // 联机对战：所有战斗输入只发意图，由服务器裁决。
    if (this.netBattle && this.online && this.battle) {
      if (this.battle.finishing) return;
      if (action === "q" || action === "c" || action === "g" || action === "x") {
        this.netBridge?.sendAction(action);
      } else if (action === "f") {
        if (!this.netFDown) {
          this.netFDown = true;
          this.netBridge?.sendF(true);
        }
      } else if (action === "t") {
        this.netTHold = true;
        this.netLocalEscape = 0;
        this.netBridge?.sendT(true);
      }
      return;
    }
    if (this.state === "explore") {
      if (action === "x") this.hissResident();
      return;
    }
    if (this.state !== "battle" || !this.battle) return;
    const b = this.battle;
    if (b.finishing) return;

    if (action === "f") {
      if (b.grapple) {
        this.registerGrappleClick();
      } else if (!this.fHeld) {
        this.fHeld = true;
        this.fHoldTime = 0;
      }
      return;
    }
    if (action === "t") {
      this.startEscapeHold();
      return;
    }
    if (b.grapple) return;
    if (action === "q" || action === "c" || action === "g") {
      this.playerStartCast(action);
    } else if (action === "x") {
      this.playerStartX();
    }
  }

  actionUp(action: string): void {
    if (!this.started) return;
    if (this.online) {
      if (action === "f" && this.netFDown) {
        this.netFDown = false;
        this.netBridge?.sendF(false);
      } else if (action === "t" && this.netTHold) {
        this.netTHold = false;
        this.netLocalEscape = 0;
        this.netBridge?.sendT(false);
      }
      if (!this.netBattle) return;
    }
    if (this.state !== "battle" || !this.battle) return;
    const b = this.battle;
    if (action === "t") {
      b.escapeHolding = false;
      b.escapeHold = 0;
      return;
    }
    if (action === "f") {
      if (b.grapple) return;
      if (!this.fHeld) return;
      const held = this.fHoldTime;
      this.fHeld = false;
      this.fHoldTime = 0;
      if (held < 0.42) this.playerFAttack();
    }
  }

  interact(): void {
    if (!this.started || this.state !== "explore") return;
    const p = this.player;
    if (p.busy || p.flight) return;
    const entry = this.world.nearestInteractable(p.pos, 2.6);
    if (!entry) return;
    if (entry.cooldownUntil !== undefined && entry.cooldownUntil > this.time) return;
    this.releaseGaze();
    const pose: CatPose =
      entry.kind === "bed" ? "sleep" : entry.kind === "rest" || entry.kind === "litter" || entry.kind === "notice" ? "sit" : "eat";
    p.busy = { entry, elapsed: 0, duration: entry.duration, pose };
    p.moving = false;
    this.ui.setPrompt(null);
    this.ui.setResidentHint(null);
    this.world.setHighlight(entry);
    this.ui.setInteractProgress(this.interactLabel(entry), 0);
    if (entry.kind === "food" || entry.kind === "water" || entry.kind === "litter") this.audio.eat();
    else if (entry.kind === "bed") this.audio.sleep();
  }

  private interactLabel(entry: Interactable): string {
    switch (entry.kind) {
      case "food":
        return "干饭中…";
      case "water":
        return "喝水 / 吨吨吨…";
      case "bed":
        return "在猫窝里摊成猫饼…";
      case "litter":
        return "在草丛里解决猫生大事…";
      case "rest":
        return "瘫在长椅上歇一会儿…";
      case "notice":
        return "凑近公告栏看看…";
    }
  }

  private updateBusy(dt: number): void {
    const busy = this.player.busy;
    if (!busy) return;
    busy.elapsed += dt;
    const progress = clamp(busy.elapsed / busy.duration, 0, 1);
    this.ui.setInteractProgress(this.interactLabel(busy.entry), progress);
    if (busy.elapsed < busy.duration) return;

    const entry = busy.entry;
    this.player.busy = null;
    this.world.setHighlight(null);
    this.ui.setInteractProgress(null, null);
    this.applyLifeEffects(entry.effects);
    this.ui.toast(entry.toast, entry.effects.face && entry.effects.face < 0 ? "bad" : "good", 4200);
    const entryPos = new THREE.Vector3(entry.position.x, 0.75, entry.position.z);
    if (entry.kind === "food") {
      this.vfx.burst(entryPos, { colors: ["#e8b76a", "#ffd98c", "#b77e45"], count: 9, speed: 1.8, life: 0.5, size: 0.055, up: 0.9 });
      this.vfx.text(entry.dynamic ? "好吃！" : "干饭！", new THREE.Vector3(this.player.pos.x, 1.9, this.player.pos.z), { color: "#ffe08a", size: 0.3, life: 0.9 });
      this.audio.eat();
    } else if (entry.kind === "water") {
      this.vfx.bubbles(new THREE.Vector3(entry.position.x, 0.45, entry.position.z), ["#bfe9ff", "#ffffff", "#8ed2ff"]);
      this.vfx.text("吨吨吨…", new THREE.Vector3(this.player.pos.x, 1.9, this.player.pos.z), { color: "#a9e4ff", size: 0.3, life: 0.9 });
    } else if (entry.kind === "bed") {
      this.vfx.text("Zzz…", new THREE.Vector3(this.player.pos.x, 1.8, this.player.pos.z), { color: "#ffffff", size: 0.36, life: 1.4, rise: 0.7 });
      this.audio.purr();
    } else if (entry.kind === "litter") {
      this.vfx.dust(new THREE.Vector3(this.player.pos.x, 0.25, this.player.pos.z), 8);
    }

    if (entry.kind === "litter") {
      const witness = this.nearestResident(this.player.pos, 7.5);
      if (witness && this.time >= witness.actionUntil) {
        this.setResidentAction(witness, "red", 1.8, "瞳孔地震", "有人看见你在草丛里方便了！面子 -2。");
        this.addFace(GARDEN_RULES.face.litterSeen, true);
        this.ui.toast("被居民看见了！面子 -2。", "bad", 3600);
        this.audio.faceDown();
      }
    }
    if (entry.kind === "notice") entry.cooldownUntil = this.time + 12;
    if (entry.remainingUses !== undefined) {
      entry.remainingUses -= 1;
      if (entry.remainingUses <= 0) {
        this.world.removeInteractable(entry);
      }
    }
    this.player.targetHeading = Math.PI;
  }

  // ------------------------------------------------------------ 生活 / 移动

  private updateExplore(dt: number): void {
    const p = this.player;
    if (p.flight) {
      this.updateFlight(dt);
      p.moving = false;
    } else if (p.busy) {
      p.moving = false;
      this.updateBusy(dt);
    } else {
      this.updateMovement(dt);
    }

    this.updateLife(dt, 1);

    // 联机模式：玩家之间的“对视 1 秒”由服务器判定，本地只保留 NPC 生态。
    if (!p.flight && !p.busy) {
      // 联机时玩家之间的对视由服务器判定；本地 NPC 仍可对视开战。
      this.updateGaze(dt);
    } else this.releaseGaze();

    // 轻脚步：在广场 / 主路 / 草地踩出不同的沙沙声（约每 0.3 秒一步）。
    if (p.moving && !p.busy && !p.flight) {
      this.footstepAcc += dt;
      if (this.footstepAcc >= 0.3) {
        this.footstepAcc = 0;
        const onPlaza = Math.hypot(p.pos.x, p.pos.z - 8) < 17.2;
        const onRoad = Math.abs(p.pos.x) < 3.6 || (p.pos.x > -43 && p.pos.x < -11 && p.pos.z > 28 && p.pos.z < 36);
        this.audio.footstep(onPlaza || onRoad ? "stone" : "grass");
      }
    } else {
      this.footstepAcc = 0.18;
    }

    if (this.state !== "explore") return;

    if (this.time >= this.nextEventAt) {
      this.triggerEvent();
    }
    this.updateProximityUi();
  }

  private updateMovement(dt: number): void {
    const p = this.player;
    let forward = (this.moveKeys.forward ? 1 : 0) - (this.moveKeys.back ? 1 : 0) + this.touchMove.y;
    let right = (this.moveKeys.right ? 1 : 0) - (this.moveKeys.left ? 1 : 0) + this.touchMove.x;
    forward = clamp(forward, -1, 1);
    right = clamp(right, -1, 1);
    const magnitude = Math.hypot(forward, right);

    if (magnitude < 0.08) {
      p.moving = false;
      p.targetHeading = this.cameraYaw;
      p.heading = lerpAngle(p.heading, p.targetHeading, dt * 9);
      return;
    }

    const length = Math.max(1, magnitude);
    forward /= length;
    right /= length;
    const sin = Math.sin(this.cameraYaw);
    const cos = Math.cos(this.cameraYaw);
    const dx = sin * forward - cos * right;
    const dz = cos * forward + sin * right;
    const moveLength = Math.hypot(dx, dz);
    if (moveLength < 0.001) {
      p.moving = false;
      return;
    }
    const dirX = dx / moveLength;
    const dirZ = dz / moveLength;
    const speed = WALK_SPEED * moveSpeedFactor(p.life);
    const moved = this.world.resolveMovement(p.pos.x, p.pos.z, dirX * speed * dt, dirZ * speed * dt, 0.34);
    p.moving = Math.hypot(moved.x - p.pos.x, moved.z - p.pos.z) > 0.0005;
    p.pos.x = moved.x;
    p.pos.z = moved.z;
    p.pos.y = 0;
    p.targetHeading = Math.atan2(dirX, dirZ);
    p.heading = lerpAngle(p.heading, p.targetHeading, dt * 12);
  }

  private updateLife(dt: number, factor: number): void {
    const life = this.player.life;
    life.hunger = clamp(life.hunger - LIFE_DECAY.hunger * dt * factor, 0, 100);
    life.water = clamp(life.water - LIFE_DECAY.water * dt * factor, 0, 100);
    life.energy = clamp(life.energy - LIFE_DECAY.energy * dt * factor, 0, 100);
    life.mood = clamp(life.mood - LIFE_DECAY.mood * dt * factor, 0, 100);
    life.needLitter = clamp(life.needLitter + LIFE_DECAY.needLitter * dt * factor, 0, 100);

    if (life.hunger < 15 && !this.warned.hunger) {
      this.warned.hunger = true;
      this.ui.toast("饿成纸片猫了！去猫饭盆或菜市场转一圈。", "bad", 3800);
    } else if (life.hunger > 30) this.warned.hunger = false;

    if (life.water < 12 && !this.warned.water) {
      this.warned.water = true;
      this.ui.toast("渴成咸鱼了！找水碗或小卖部汽水。", "bad", 3800);
    } else if (life.water > 28) this.warned.water = false;

    if (life.energy < 12 && !this.warned.energy) {
      this.warned.energy = true;
      this.ui.toast("困得睁不开眼，回猫窝睡一觉。", "bad", 3800);
    } else if (life.energy > 28) this.warned.energy = false;

    if (life.needLitter > 92 && !this.warned.litter) {
      this.warned.litter = true;
      this.ui.toast("憋得走路夹尾巴，去草丛解决一下。", "bad", 3800);
    } else if (life.needLitter < 60) this.warned.litter = false;
  }

  private applyLifeEffects(effects: LifeEffects): void {
    const life = this.player.life;
    if (effects.hunger !== undefined) life.hunger = clamp(life.hunger + effects.hunger, 0, 100);
    if (effects.water !== undefined) life.water = clamp(life.water + effects.water, 0, 100);
    if (effects.energy !== undefined) life.energy = clamp(life.energy + effects.energy, 0, 100);
    if (effects.mood !== undefined) life.mood = clamp(life.mood + effects.mood, 0, 100);
    if (effects.needLitter !== undefined) life.needLitter = clamp(life.needLitter + effects.needLitter, 0, 100);
    if (effects.face) this.addFace(effects.face);
  }

  private lifeWarning(): string {
    const life = this.player.life;
    if (life.hunger < 15) return "饿成纸片猫 · 跑得慢 / 攒士气少";
    if (life.water < 12) return "渴成咸鱼 · 跑得慢";
    if (life.energy < 12) return "困成猫饼 · 攒士气少";
    if (life.needLitter > 92) return "憋得夹尾巴 · 跑得慢";
    return "";
  }

  private addFace(delta: number, silent = false): void {
    if (!delta) return;
    this.player.face = clamp(this.player.face + delta, -999, 999);
    if (!silent) {
      if (delta > 0) this.audio.faceUp();
      else this.audio.faceDown();
    }
    this.ui.setPlayerInfo(this.player.name, faceTitle(this.player.face), this.player.face);
    this.syncProfile();
  }

  private startPlayerFlight(direction: THREE.Vector3): void {
    const p = this.player;
    const length = Math.hypot(direction.x, direction.z) || 1;
    const dirX = direction.x / length;
    const dirZ = direction.z / length;
    const distance = 7.2;
    let x = p.pos.x;
    let z = p.pos.z;
    const steps = 18;
    for (let i = 0; i < steps; i++) {
      const moved = this.world.resolveMovement(x, z, (dirX * distance) / steps, (dirZ * distance) / steps, 0.36);
      x = moved.x;
      z = moved.z;
    }
    p.pos.y = 0;
    p.flight = {
      start: p.pos.clone(),
      end: new THREE.Vector3(x, 0, z),
      elapsed: 0,
      duration: 0.9,
      heading: Math.atan2(dirX, dirZ)
    };
    p.busy = null;
    p.moving = false;
    p.heading = Math.atan2(dirX, dirZ);
    p.targetHeading = p.heading;
    this.firstPerson = false;
    this.releaseGaze();
    this.ui.hideProgressUi();
  }

  private updateFlight(dt: number): void {
    const flight = this.player.flight;
    if (!flight) return;
    flight.elapsed += dt;
    const t = clamp(flight.elapsed / flight.duration, 0, 1);
    this.player.pos.lerpVectors(flight.start, flight.end, t);
    this.player.pos.y = Math.sin(t * Math.PI) * 2.25;
    if (t >= 1) {
      this.player.pos.copy(flight.end);
      this.player.pos.y = 0;
      this.player.flight = null;
      this.player.targetHeading = this.cameraYaw;
    }
  }

  private updateGaze(dt: number): void {
    const p = this.player;
    if (this.time < this.gazeLockUntil || p.moving) {
      this.releaseGaze();
      return;
    }
    const forwardX = Math.sin(this.cameraYaw);
    const forwardZ = Math.cos(this.cameraYaw);
    let chosen: NpcCat | null = null;
    let bestScore = -Infinity;
    for (const npc of this.npcs) {
      if (npc.state !== "wander") continue;
      if (npc.forcedUntil > this.time) continue;
      if (npc.cooldownUntil > this.time) continue;
      if (this.time < npc.downTimer) continue;
      const dx = npc.pos.x - p.pos.x;
      const dz = npc.pos.z - p.pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist > GARDEN_RULES.noticeRadius || dist < 0.65) continue;
      const dot = (dx * forwardX + dz * forwardZ) / dist;
      if (dot < Math.cos((GARDEN_RULES.noticeHalfAngleDeg * Math.PI) / 180)) continue;
      const score = dot - dist * 0.02;
      if (score > bestScore) {
        bestScore = score;
        chosen = npc;
      }
    }

    if (!chosen) {
      this.releaseGaze();
      return;
    }
    if (this.gazeNpc !== chosen) {
      if (this.gazeNpc) this.gazeNpc.gazeTimer = 0;
      this.gazeNpc = chosen;
      chosen.gazeTimer = 0;
    }

    const dx = chosen.pos.x - p.pos.x;
    const dz = chosen.pos.z - p.pos.z;
    const dist = Math.hypot(dx, dz);
    const playerDot = (dx * forwardX + dz * forwardZ) / Math.max(0.0001, dist);
    const npcForwardX = Math.sin(chosen.yaw);
    const npcForwardZ = Math.cos(chosen.yaw);
    const npcDot = (-dx * npcForwardX - dz * npcForwardZ) / Math.max(0.0001, dist);
    const playerFacing = playerDot >= Math.cos((GARDEN_RULES.gazeHalfAngleDeg * Math.PI) / 180);
    const npcFacing = npcDot >= Math.cos((GARDEN_RULES.gazeHalfAngleDeg * Math.PI) / 180);
    if (dist <= GARDEN_RULES.gazeRadius && playerFacing && npcFacing) {
      chosen.gazeTimer += dt;
      if (chosen.gazeTimer >= GARDEN_RULES.gazeMs / 1000) {
        this.beginBattle(chosen);
      }
    } else {
      chosen.gazeTimer = 0;
    }
  }

  private releaseGaze(): void {
    if (this.gazeNpc) this.gazeNpc.gazeTimer = 0;
    this.gazeNpc = null;
  }

  private updateProximityUi(): void {
    const p = this.player;
    if (p.busy || p.flight) {
      this.world.setHighlight(null);
      this.ui.setPrompt(null);
      this.ui.setResidentHint(null);
      return;
    }
    const entry = this.world.nearestInteractable(p.pos, 2.6);
    this.world.setHighlight(entry);
    this.ui.setPrompt(entry ? entry.label : null);
    const resident = this.nearestResident(p.pos, 3.6);
    this.ui.setResidentHint(resident ? `抽查${resident.def.name}的精神状态` : null);
  }

  // ------------------------------------------------------------ NPC 猫

  private updateNpcs(dt: number): void {
    for (const npc of this.npcs) {
      if (npc.state === "battle" || npc.state === "duel") continue;
      const model = npc.model;

      if (npc.state === "down") {
        npc.downTimer -= dt;
        npc.model.setPose("dead");
        model.group.position.copy(npc.pos);
        model.group.position.y = 0;
        model.group.rotation.y = npc.yaw;
        model.update(dt);
        if (npc.downTimer <= 0) {
          npc.state = "wander";
          npc.pos.copy(npc.home);
          npc.pos.y = 0;
          npc.yaw = Math.random() * Math.PI * 2;
          npc.target = null;
          npc.forcedPose = null;
          npc.forcedUntil = 0;
          npc.forcePos = null;
          npc.eventReturn = false;
          npc.wanderPause = 1 + Math.random() * 2;
          npc.goal = null;
          npc.goalTarget = null;
          npc.goalEntry = null;
          npc.goalTimer = 0;
          npc.needs.energy = Math.max(npc.needs.energy, 70);
          npc.model.group.position.copy(npc.pos);
          npc.model.group.rotation.y = npc.yaw;
          model.setPose("idle");
          model.update(dt);
        }
        continue;
      }

      if (npc.forcedUntil > 0 && this.time >= npc.forcedUntil) {
        npc.forcedUntil = 0;
        npc.forcedPose = null;
        if (npc.eventReturn || npc.forcePos) {
          npc.eventReturn = false;
          npc.pos.copy(npc.home);
          npc.pos.y = 0;
          npc.yaw = Math.random() * Math.PI * 2;
          npc.target = null;
          npc.wanderPause = 1 + Math.random() * 2;
        }
        npc.forcePos = null;
        if (npc.state === "event") npc.state = "wander";
      }

      if (npc.forcedUntil > this.time && npc.forcedPose) {
        if (npc.forcePos) npc.pos.copy(npc.forcePos);
        model.group.position.copy(npc.pos);
        model.group.rotation.y = npc.yaw;
        model.setPose(npc.forcedPose);
        model.update(dt);
        continue;
      }

      if (this.gazeNpc === npc) {
        const dx = this.player.pos.x - npc.pos.x;
        const dz = this.player.pos.z - npc.pos.z;
        const desired = Math.atan2(dx, dz);
        npc.yaw = lerpAngle(npc.yaw, desired, dt * 8);
        npc.target = null;
        model.group.position.copy(npc.pos);
        model.group.rotation.y = npc.yaw;
        model.setPose("stare");
        model.update(dt);
        continue;
      }

      // 正在干饭 / 喝水 / 睡觉：原地摆姿势，慢慢把需求补回来。
      if (npc.goal && npc.goalTimer > 0) {
        npc.goalTimer -= dt;
        const rate = dt * 22;
        if (npc.goal === "eat") npc.needs.hunger = clamp(npc.needs.hunger + rate, 0, 100);
        if (npc.goal === "drink") npc.needs.water = clamp(npc.needs.water + rate, 0, 100);
        if (npc.goal === "sleep") npc.needs.energy = clamp(npc.needs.energy + rate, 0, 100);
        const goalPose: CatPose = npc.goal === "eat" ? "eat" : npc.goal === "drink" ? "drink" : "sleep";
        model.group.position.copy(npc.pos);
        model.group.rotation.y = npc.yaw;
        model.setPose(goalPose);
        model.update(dt);
        if (npc.goalTimer <= 0) {
          npc.emote = npc.goal === "sleep" ? "呼噜呼噜…" : "吃饱喝足！";
          npc.emoteUntil = this.time + 2.4;
          npc.goal = null;
          npc.goalEntry = null;
          npc.goalTarget = null;
          npc.target = null;
          npc.wanderPause = 0.8 + Math.random() * 2;
        }
        continue;
      }

      // 有需求目标时优先去目标点；走到了就开始吃 / 喝 / 睡。
      if (npc.goal && npc.goalTarget) {
        const gdx = npc.goalTarget.x - npc.pos.x;
        const gdz = npc.goalTarget.z - npc.pos.z;
        if (Math.hypot(gdx, gdz) < 0.6) {
          npc.goalTimer = 3.6;
          npc.target = null;
          npc.wanderPause = 0;
          if (npc.goalEntry) {
            npc.yaw = Math.atan2(npc.goalEntry.position.x - npc.pos.x, npc.goalEntry.position.z - npc.pos.z);
          }
          model.group.rotation.y = npc.yaw;
          model.setPose(npc.goal === "eat" ? "eat" : npc.goal === "drink" ? "drink" : "sleep");
          model.update(dt);
          continue;
        }
        if (!npc.target) npc.target = npc.goalTarget.clone();
      }

      if (!npc.target) {
        npc.wanderPause -= dt;
        if (this.time > npc.idlePoseUntil) {
          const roll = Math.random();
          npc.idlePose = roll < 0.2 ? "sit" : roll < 0.28 ? "sleep" : roll < 0.36 ? "groom" : roll < 0.42 ? "stretch" : "idle";
          npc.idlePoseUntil = this.time + 3 + Math.random() * 5;
        }
        if (npc.wanderPause <= 0) {
          npc.target = this.findOpenPoint(npc.home.x, npc.home.z, 4.5) ?? null;
          if (!npc.target) npc.wanderPause = 2;
        }
      }

      let moving = false;
      if (npc.target) {
        const dx = npc.target.x - npc.pos.x;
        const dz = npc.target.z - npc.pos.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 0.24) {
          npc.target = null;
          npc.wanderPause = 1.2 + Math.random() * 3;
          npc.pos.y = 0;
          moving = false;
        } else {
          const speed = npc.goal ? 1.5 : 1.08;
          const moved = this.world.resolveMovement(
            npc.pos.x,
            npc.pos.z,
            (dx / dist) * speed * dt,
            (dz / dist) * speed * dt,
            0.32
          );
          if (Math.hypot(moved.x - npc.pos.x, moved.z - npc.pos.z) < 0.0004) {
            npc.target = null;
            npc.wanderPause = 1.5;
          } else {
            npc.pos.x = moved.x;
            npc.pos.z = moved.z;
            npc.pos.y = 0;
            npc.yaw = lerpAngle(npc.yaw, Math.atan2(dx, dz), dt * 7);
            moving = true;
          }
        }
      }

      model.group.position.copy(npc.pos);
      model.group.rotation.y = npc.yaw;
      // 正盯着玩家对视时，别切到睡姿/舔毛。
      const idlePose: CatPose =
        npc.idlePose === "sleep" || npc.idlePose === "groom" ? (this.gazeNpc === npc ? "stare" : npc.idlePose) : npc.idlePose;
      model.setPose(moving ? "walk" : idlePose);
      model.update(dt);
    }
  }

  // ------------------------------------------------------------ NPC 猫生态：需求 / 互殴 / 投喂

  private updateNpcEcology(dt: number): void {
    // 1) 需求缓慢下降；低了就自己找饭盆 / 水碗 / 猫窝。
    for (const npc of this.npcs) {
      if (npc.state === "battle" || npc.state === "duel") continue;
      npc.needs.hunger = clamp(npc.needs.hunger - 0.09 * dt, 0, 100);
      npc.needs.water = clamp(npc.needs.water - 0.11 * dt, 0, 100);
      npc.needs.energy = clamp(npc.needs.energy - 0.075 * dt, 0, 100);
      if (npc.state !== "wander" || npc.goal || npc.forcedUntil > this.time || npc === this.gazeNpc) continue;
      if (this.time < npc.downTimer) continue;

      let wanted: NpcGoal | null = null;
      if (npc.needs.hunger < 34) wanted = "eat";
      else if (npc.needs.water < 32) wanted = "drink";
      else if (npc.needs.energy < 28) wanted = "sleep";
      if (!wanted) continue;

      const kind = wanted === "eat" ? "food" : wanted === "drink" ? "water" : "bed";
      let best: Interactable | null = null;
      let bestDist = Infinity;
      for (const entry of this.world.interactables) {
        if (entry.kind !== kind || entry.dynamic) continue;
        if (entry.cooldownUntil !== undefined && entry.cooldownUntil > this.time) continue;
        const d = horizontalDistance(entry.position, npc.pos);
        if (d < bestDist) {
          best = entry;
          bestDist = d;
        }
      }
      if (!best) continue;
      const dirX = npc.pos.x - best.position.x;
      const dirZ = npc.pos.z - best.position.z;
      const len = Math.hypot(dirX, dirZ) || 1;
      let target = new THREE.Vector3(best.position.x + (dirX / len) * 0.95, 0, best.position.z + (dirZ / len) * 0.95);
      if (this.world.isBlocked(target.x, target.z, 0.4)) {
        target = this.findOpenPoint(best.position.x, best.position.z, 1.6) ?? target;
      }
      npc.goal = wanted;
      npc.goalEntry = best;
      npc.goalTarget = target;
      npc.target = target.clone();
      npc.wanderPause = 0;
      npc.emote = wanted === "eat" ? "🍚 饿了，去干饭" : wanted === "drink" ? "💧 渴了，去喝水" : "💤 困了，去睡觉";
      npc.emoteUntil = this.time + 4;
    }

    // 2) 两只 NPC 猫互相看不顺眼 → 对视 1 秒 → 猫猫斗。
    if (this.state === "explore" && this.time >= this.nextDuelAt) {
      this.nextDuelAt = this.time + 26 + Math.random() * 22;
      const ready = this.npcs.filter(
        (npc) =>
          npc.state === "wander" &&
          !npc.goal &&
          npc.forcedUntil <= this.time &&
          npc.cooldownUntil <= this.time &&
          npc !== this.gazeNpc &&
          npc.downTimer <= this.time
      );
      let pair: [NpcCat, NpcCat] | null = null;
      let bestScore = 0;
      for (let i = 0; i < ready.length; i++) {
        for (let j = i + 1; j < ready.length; j++) {
          const a = ready[i];
          const b = ready[j];
          const d = horizontalDistance(a.pos, b.pos);
          if (d > 12 || d < 0.8) continue;
          if (horizontalDistance(a.pos, this.player.pos) > 38) continue;
          const score = a.def.aggression + b.def.aggression + (a.def.skill + b.def.skill) * 0.6 - d * 0.05;
          if (score > bestScore) {
            bestScore = score;
            pair = [a, b];
          }
        }
      }
      if (pair) this.startNpcDuel(pair[0], pair[1]);
    }

    // 3) 推进进行中的 NPC 猫猫斗。
    for (const duel of [...this.duels]) this.updateNpcDuel(duel, dt);

    // 4) 友好投喂：玩家饿的时候，附近的猫会叼来一条小鱼干。
    if (this.state === "explore" && this.time >= this.nextNpcShareAt && this.player.life.hunger < 45 && !this.player.busy && !this.player.flight) {
      this.nextNpcShareAt = this.time + 50 + Math.random() * 20;
      const giver = this.npcs
        .filter(
          (npc) =>
            npc.state === "wander" &&
            !npc.goal &&
            npc.forcedUntil <= this.time &&
            npc.cooldownUntil <= this.time &&
            npc !== this.gazeNpc &&
            horizontalDistance(npc.pos, this.player.pos) < 8.5
        )
        .sort((a, b) => horizontalDistance(a.pos, this.player.pos) - horizontalDistance(b.pos, this.player.pos))[0];
      if (giver) {
        if (this.gazeNpc === giver) this.releaseGaze();
        this.forceNpcPose(giver, "talk", 2.4, { lookAt: this.player.pos });
        const fwdX = Math.sin(this.cameraYaw);
        const fwdZ = Math.cos(this.cameraYaw);
        const point = this.findOpenPoint(this.player.pos.x + fwdX * 1.3, this.player.pos.z + fwdZ * 1.3, 1.2) ?? this.player.pos.clone();
        this.spawnEventFood("fish", point.x, point.z, `${giver.def.name}叼来的小鱼干`, { hunger: 26, mood: 6 }, "别的猫叼来一条小鱼干，饱食 +26，心情 +6，面子 +1。", 34);
        this.addFace(1);
        this.stats.npcShares += 1;
        this.syncProfile();
        this.audio.meow();
        this.vfx.text("叼来一条小鱼干", new THREE.Vector3(giver.pos.x, 1.8, giver.pos.z), { color: "#ffe9b0", size: 0.28, life: 1.6 });
        this.ui.toast(`${giver.def.name}叼来一条小鱼干放在你面前，面子 +1。`, "good", 3600);
      }
    }

    // 5) 随机环境闲聊：两只附近 NPC 相互示意（只做演出）。
    if (this.time >= this.nextAmbientAt) {
      this.nextAmbientAt = this.time + 14 + Math.random() * 14;
      const resident = randomFrom(this.residents);
      if (resident.action === "none" && resident.dog && resident.actionUntil <= this.time) {
        if (horizontalDistance(resident.pos, this.player.pos) < 18) this.audio.bark();
      }
    }
  }

  private startNpcDuel(a: NpcCat, b: NpcCat): boolean {
    if (a.state !== "wander" || b.state !== "wander") return false;
    if (this.duels.some((d) => d.a === a || d.b === b || d.a === b || d.b === a)) return false;
    if (this.gazeNpc === a || this.gazeNpc === b) return false;

    // 摆到面对面的距离，尽量贴近原来的中点。
    const dx = b.pos.x - a.pos.x;
    const dz = b.pos.z - a.pos.z;
    const dist = Math.hypot(dx, dz) || 1;
    const dirX = dx / dist;
    const dirZ = dz / dist;
    const midX = (a.pos.x + b.pos.x) / 2;
    const midZ = (a.pos.z + b.pos.z) / 2;
    const sep = 2.35;
    const ax = midX - dirX * sep * 0.5;
    const az = midZ - dirZ * sep * 0.5;
    const bx = midX + dirX * sep * 0.5;
    const bz = midZ + dirZ * sep * 0.5;
    const limit = this.world.bounds - 1;
    if (
      Math.abs(ax) < limit &&
      Math.abs(az) < limit &&
      Math.abs(bx) < limit &&
      Math.abs(bz) < limit &&
      !this.world.isBlocked(ax, az, 0.34) &&
      !this.world.isBlocked(bx, bz, 0.34)
    ) {
      a.pos.set(ax, 0, az);
      b.pos.set(bx, 0, bz);
    }
    a.state = "duel";
    b.state = "duel";
    a.target = null;
    b.target = null;
    a.forcedPose = null;
    b.forcedPose = null;
    a.yaw = Math.atan2(b.pos.x - a.pos.x, b.pos.z - a.pos.z);
    b.yaw = Math.atan2(a.pos.x - b.pos.x, a.pos.z - b.pos.z);
    a.emote = "⚔ 对上眼了";
    b.emote = "⚔ 对上眼了";
    a.emoteUntil = this.time + 6;
    b.emoteUntil = this.time + 6;
    this.duels.push({
      a,
      b,
      phase: "gaze",
      t: 0,
      nextHitAt: 0.5,
      attackerIsA: Math.random() < a.def.aggression / (a.def.aggression + b.def.aggression),
      hpA: (46 + a.def.skill * 26) * AI_TUNING[this.aiDifficulty].npcDuel,
      hpB: (46 + b.def.skill * 26) * AI_TUNING[this.aiDifficulty].npcDuel,
      poseA: "stare",
      poseB: "stare",
      poseUntilA: 0,
      poseUntilB: 0,
      watched: false,
      announced: false
    });
    return true;
  }

  private updateNpcDuel(duel: NpcDuel, dt: number): void {
    const { a, b } = duel;
    if (a.state !== "duel" || b.state !== "duel") {
      this.cancelDuel(duel);
      return;
    }
    duel.t += dt;
    const dist = horizontalDistance(a.pos, b.pos);
    if (dist > 4.5) {
      this.cancelDuel(duel);
      return;
    }

    const faceEachOther = (): void => {
      a.yaw = lerpAngle(a.yaw, Math.atan2(b.pos.x - a.pos.x, b.pos.z - a.pos.z), dt * 8);
      b.yaw = lerpAngle(b.yaw, Math.atan2(a.pos.x - b.pos.x, a.pos.z - b.pos.z), dt * 8);
    };

    if (duel.phase === "gaze") {
      faceEachOther();
      duel.poseA = "stare";
      duel.poseB = "stare";
      if (!duel.announced && horizontalDistance(a.pos, this.player.pos) < 26 && this.time - this.lastDuelToastAt > 4) {
        duel.announced = true;
        this.lastDuelToastAt = this.time;
        this.ui.toast(`${a.def.name}和${b.def.name}对上了眼，1 秒后开打！`, "", 3200);
      }
      if (duel.t >= 1.0) {
        duel.phase = "fight";
        duel.t = 0;
        duel.nextHitAt = 0.25;
        this.audio.fightStart();
        if (horizontalDistance(a.pos, this.player.pos) < 30) {
          const mid = new THREE.Vector3((a.pos.x + b.pos.x) / 2, 1.4, (a.pos.z + b.pos.z) / 2);
          this.vfx.text("猫猫斗！", mid, { color: "#ffe05a", size: 0.42, life: 1.1 });
          this.vfx.ring(mid, { color: "#ffd86b", to: 2.2 });
        }
      }
    } else {
      faceEachOther();
      if (this.time >= duel.poseUntilA) duel.poseA = "idle";
      if (this.time >= duel.poseUntilB) duel.poseB = "idle";
      if (this.time >= duel.nextHitAt) {
        duel.nextHitAt = this.time + 0.42 + Math.random() * 0.36;
        const attacker = duel.attackerIsA ? a : b;
        const defender = duel.attackerIsA ? b : a;
        const defenderHp = duel.attackerIsA ? duel.hpB : duel.hpA;
        if (defenderHp > 0) {
          const heavy = Math.random() < 0.24;
          const damage = Math.round(
            ((heavy ? 12 : 7) + attacker.def.skill * 7 + Math.random() * 4) * AI_TUNING[this.aiDifficulty].npcDuel
          );
          if (duel.attackerIsA) duel.hpB = Math.max(0, duel.hpB - damage);
          else duel.hpA = Math.max(0, duel.hpA - damage);
          const defPos = new THREE.Vector3(defender.pos.x, 1.15, defender.pos.z);
          this.vfx.text(`-${damage}`, defPos, { color: heavy ? "#ffe05a" : "#ffffff", size: heavy ? 0.38 : 0.3, life: 0.7 });
          this.vfx.burst(defPos, { count: 8, colors: ["#ffe6a8", "#ffb35c", "#ffffff"], speed: 2.4, life: 0.36, size: 0.055 });
          this.vfx.slash(defPos, Math.atan2(defender.pos.x - attacker.pos.x, defender.pos.z - attacker.pos.z), "#fff1cf");
          defender.model.flash();
          if (this.time - this.lastDuelToastAt > 9 && horizontalDistance(defender.pos, this.player.pos) < 20) {
            this.audio.clash();
          }
          if (duel.attackerIsA) {
            duel.poseA = heavy ? "heavy" : "attack";
            duel.poseUntilA = this.time + 0.34;
            duel.poseB = "stagger";
            duel.poseUntilB = this.time + 0.34;
          } else {
            duel.poseB = heavy ? "heavy" : "attack";
            duel.poseUntilB = this.time + 0.34;
            duel.poseA = "stagger";
            duel.poseUntilA = this.time + 0.34;
          }
          if (duel.hpA <= 0 || duel.hpB <= 0) {
            this.finishNpcDuel(duel, duel.hpB <= 0 ? a : b, duel.hpB <= 0 ? b : a);
            return;
          }
        }
        duel.attackerIsA = !duel.attackerIsA;
      }
    }

    // 把姿势和位置写回模型。
    const apply = (npc: NpcCat, pose: CatPose): void => {
      npc.model.group.position.copy(npc.pos);
      npc.model.group.position.y = 0;
      npc.model.group.rotation.y = npc.yaw;
      npc.model.setPose(pose);
      npc.model.update(dt);
      if (pose === "stagger") npc.model.flash();
    };
    apply(a, duel.poseA);
    apply(b, duel.poseB);

    // 玩家围观计数。
    if (!duel.watched && this.state === "explore" && horizontalDistance(a.pos, this.player.pos) < 16) {
      duel.watched = true;
      this.stats.duelsWatched += 1;
      this.syncProfile();
    }
  }

  private finishNpcDuel(duel: NpcDuel, winner: NpcCat, loser: NpcCat): void {
    const idx = this.duels.indexOf(duel);
    if (idx >= 0) this.duels.splice(idx, 1);
    winner.state = "wander";
    winner.target = null;
    winner.wanderPause = 2.5;
    winner.cooldownUntil = this.time + 8;
    winner.face += 3;
    winner.forcedPose = "talk";
    winner.forcedUntil = this.time + 2.4;
    winner.eventReturn = false;
    winner.forcePos = null;
    winner.yaw = Math.atan2(loser.pos.x - winner.pos.x, loser.pos.z - winner.pos.z);
    winner.emote = "🏆 拿下！";
    winner.emoteUntil = this.time + 3.5;
    loser.state = "down";
    loser.downTimer = GARDEN_RULES.npcRecoverMs / 1000;
    loser.cooldownUntil = this.time + 6;
    loser.target = null;
    loser.goal = null;
    loser.goalEntry = null;
    loser.goalTarget = null;
    loser.goalTimer = 0;
    loser.forcedPose = null;
    loser.forcedUntil = 0;
    loser.forcePos = null;
    loser.eventReturn = false;
    loser.model.setPose("dead");
    loser.model.group.position.copy(loser.pos);
    loser.model.group.rotation.y = loser.yaw;
    const near = horizontalDistance(loser.pos, this.player.pos) < 26;
    if (near) {
      const pos = new THREE.Vector3(loser.pos.x, 1.3, loser.pos.z);
      this.vfx.text("拍趴！", pos, { color: "#ffd54a", size: 0.4, life: 0.9 });
      this.vfx.burst(pos, { count: 14, colors: ["#ffe6a8", "#ffb35c", "#ffffff"], speed: 3.2, life: 0.5 });
      this.audio.cheer();
      this.ui.toast(`${winner.def.name}把${loser.def.name}拍趴了！${winner.def.name}面子 +3。`, "", 3600);
    }
  }

  private cancelDuel(duel: NpcDuel): boolean {
    const idx = this.duels.indexOf(duel);
    if (idx < 0) return false;
    this.duels.splice(idx, 1);
    for (const npc of [duel.a, duel.b]) {
      if (npc.state === "duel") {
        npc.state = "wander";
        npc.target = null;
        npc.wanderPause = 1.5 + Math.random() * 2;
        npc.cooldownUntil = this.time + 5;
        npc.model.setPose("idle");
      }
    }
    return true;
  }

  private cancelAllDuels(): void {
    for (const duel of [...this.duels]) this.cancelDuel(duel);
  }

  private cancelDuelFor(npc: NpcCat): void {
    for (const duel of [...this.duels]) {
      if (duel.a === npc || duel.b === npc) this.cancelDuel(duel);
    }
    if (npc.state === "duel") {
      npc.state = "wander";
      npc.target = null;
      npc.cooldownUntil = this.time + 5;
      npc.model.setPose("idle");
    }
  }

  // ------------------------------------------------------------ 居民

  private updateResidents(dt: number): void {
    for (const resident of this.residents) {
      let activeAction: HumanAction = "none";
      if (this.time < resident.actionUntil) {
        activeAction = resident.action;
      } else if (resident.action !== "none") {
        resident.action = "none";
      }
      const actionT = this.time - resident.actionStartedAt;

      let moving = false;
      if (activeAction === "flee") {
        const dx = resident.pos.x - this.player.pos.x;
        const dz = resident.pos.z - this.player.pos.z;
        const dist = Math.hypot(dx, dz) || 1;
        const moved = this.world.resolveMovement(
          resident.pos.x,
          resident.pos.z,
          (dx / dist) * 2.0 * dt,
          (dz / dist) * 2.0 * dt,
          0.36
        );
        resident.pos.x = moved.x;
        resident.pos.z = moved.z;
        resident.yaw = lerpAngle(resident.yaw, Math.atan2(dx, dz), dt * 8);
        moving = true;
      } else if (activeAction === "none") {
        if (!resident.target) {
          resident.wanderPause -= dt;
          if (resident.wanderPause <= 0) {
            resident.target = this.findOpenPoint(resident.home.x, resident.home.z, resident.def.patrolRadius) ?? null;
            if (!resident.target) resident.wanderPause = 2;
          }
        }
        if (resident.target) {
          const dx = resident.target.x - resident.pos.x;
          const dz = resident.target.z - resident.pos.z;
          const dist = Math.hypot(dx, dz);
          if (dist < 0.25) {
            resident.target = null;
            resident.wanderPause = 1.2 + Math.random() * 3;
          } else {
            const moved = this.world.resolveMovement(
              resident.pos.x,
              resident.pos.z,
              (dx / dist) * 0.92 * dt,
              (dz / dist) * 0.92 * dt,
              0.36
            );
            if (Math.hypot(moved.x - resident.pos.x, moved.z - resident.pos.z) < 0.0004) {
              resident.target = null;
              resident.wanderPause = 1.8;
            } else {
              resident.pos.x = moved.x;
              resident.pos.z = moved.z;
              resident.yaw = lerpAngle(resident.yaw, Math.atan2(dx, dz), dt * 6);
              moving = true;
            }
          }
        }
      }
      resident.pos.y = 0;
      resident.model.group.position.copy(resident.pos);
      resident.model.group.rotation.y = resident.yaw;

      // 居民的日常小动作：大爷扇扇子、小哥看手机、老板扫地、大妈闲聊。
      if (activeAction === "none" && !moving) {
        if (this.time >= resident.ambientUntil) {
          const pick: HumanAmbient =
            resident.def.style === "grandpa"
              ? "fan"
              : resident.def.style === "delivery" || resident.def.style === "courier"
                ? "phone"
                : resident.def.style === "shopkeeper"
                  ? "sweep"
                  : resident.def.style === "auntie"
                    ? "chat"
                    : "none";
          resident.ambient = resident.ambient === pick ? "none" : pick;
          resident.ambientUntil = this.time + (resident.ambient === "none" ? 2 + Math.random() * 3 : 3.5 + Math.random() * 4);
        }
      } else {
        resident.ambient = "none";
      }
      resident.model.update(dt, moving ? "walk" : "idle", activeAction, actionT, resident.ambient);

      // 遛狗大叔的柯基：跟着脚后跟，居民被哈气时跟着汪汪。
      if (resident.dog) {
        const dog = resident.dog;
        const backX = -Math.sin(resident.yaw) * 1.05;
        const backZ = -Math.cos(resident.yaw) * 1.05;
        let tx = resident.pos.x + backX + Math.cos(resident.yaw) * 0.55;
        let tz = resident.pos.z + backZ - Math.sin(resident.yaw) * 0.55;
        if (this.world.isBlocked(tx, tz, 0.25)) {
          tx = resident.pos.x + backX;
          tz = resident.pos.z + backZ;
        }
        const ddx = tx - dog.pos.x;
        const ddz = tz - dog.pos.z;
        const ddist = Math.hypot(ddx, ddz);
        let dogMoving = false;
        if (ddist > 8) {
          dog.pos.set(tx, 0, tz);
        } else if (ddist > 0.25) {
          const step = Math.min(ddist, 3.4 * dt);
          const moved = this.world.resolveMovement(dog.pos.x, dog.pos.z, (ddx / ddist) * step, (ddz / ddist) * step, 0.24);
          dog.pos.x = moved.x;
          dog.pos.z = moved.z;
          dog.yaw = lerpAngle(dog.yaw, Math.atan2(ddx, ddz), dt * 8);
          dogMoving = true;
        }
        let dogPose: DogPose = dogMoving ? "walk" : "idle";
        if (activeAction === "kick" || activeAction === "red" || activeAction === "flee") dogPose = "bark";
        else if (!dogMoving && resident.ambient === "none" && activeAction === "none") {
          dogPose = Math.sin(this.time * 0.4 + dog.pos.x) > 0.55 ? "sit" : "idle";
        }
        dog.pose = dogPose;
        dog.pos.y = 0;
        dog.model.group.position.copy(dog.pos);
        dog.model.group.rotation.y = dogMoving || dogPose === "bark" ? dog.yaw : resident.yaw;
        dog.model.setPose(dogPose);
        dog.model.update(dt);
      }
    }
  }

  private nearestResident(position: THREE.Vector3, radius: number): Resident | null {
    let best: Resident | null = null;
    let bestDist = radius;
    for (const resident of this.residents) {
      const d = horizontalDistance(position, resident.pos);
      if (d < bestDist) {
        best = resident;
        bestDist = d;
      }
    }
    return best;
  }

  private setResidentAction(
    resident: Resident,
    action: HumanAction,
    duration: number,
    mental: string,
    _line = ""
  ): void {
    resident.action = action;
    resident.actionStartedAt = this.time;
    resident.actionUntil = this.time + duration;
    resident.mental = mental;
    resident.mentalUntil = this.time + duration + 1.4;
    resident.target = null;
  }

  private hissResident(): void {
    if (this.state !== "explore") return;
    if (this.time - this.lastHissAt < 0.45) return;
    this.lastHissAt = this.time;
    if (this.player.busy || this.player.flight) return;
    this.audio.hiss();
    const resident = this.nearestResident(this.player.pos, 3.6);
    if (!resident) {
      this.ui.toast("附近没有居民可以抽查。", "", 1800);
      return;
    }
    if (resident.cooldownUntil > this.time) {
      this.ui.toast(`${resident.def.name}刚被你哈过，还在缓神。`, "", 1900);
      return;
    }
    const reactions = REACTIONS[resident.def.style];
    const total = reactions.reduce((sum, reaction) => sum + reaction.weight, 0);
    let roll = Math.random() * total;
    let picked = reactions[0];
    for (const reaction of reactions) {
      roll -= reaction.weight;
      if (roll <= 0) {
        picked = reaction;
        break;
      }
    }

    const actionMap: Record<string, HumanAction> = {
      kick: "kick",
      give: "give",
      happy: "laugh",
      dance: "dance",
      flee: "flee",
      angry: "red",
      callCats: "red",
      bless: "bless",
      red: "red"
    };
    const durationMap: Record<string, number> = {
      kick: 0.8,
      give: 1.6,
      happy: 1.6,
      dance: 2.6,
      flee: 1.3,
      angry: 1.8,
      callCats: 1.7,
      bless: 2.0,
      red: 1.8
    };
    const action = actionMap[picked.id] ?? "laugh";
    const duration = durationMap[picked.id] ?? 1.6;
    this.setResidentAction(resident, action, duration, picked.mental, picked.line);
    resident.cooldownUntil = this.time + 3.2;
    resident.yaw = Math.atan2(this.player.pos.x - resident.pos.x, this.player.pos.z - resident.pos.z);

    let faceDelta = 0;
    let kind: "" | "good" | "bad" = "";
    if (picked.id === "kick") {
      faceDelta = GARDEN_RULES.face.residentKick;
      const dir = new THREE.Vector3(
        this.player.pos.x - resident.pos.x,
        0,
        this.player.pos.z - resident.pos.z
      );
      this.startPlayerFlight(dir);
      this.shake = 0.45;
      this.camPunch = 1;
      this.vfx.burst(new THREE.Vector3(this.player.pos.x, 0.7, this.player.pos.z), {
        colors: ["#ffffff", "#ffe9b0", "#f2d6a2", "#ffb35c"],
        count: 20,
        speed: 4.4,
        life: 0.75,
        size: 0.075,
        up: 2.2,
        gravity: 4.5
      });
      this.vfx.text("你被一脚送走了！", new THREE.Vector3(this.player.pos.x, 2.3, this.player.pos.z), {
        color: "#ffe05a",
        outline: "#5b2312",
        size: 0.4,
        life: 1.5
      });
      this.ui.flash("#ffd27a", 0.55, 380);
      this.audio.kick();
      if (resident.dog || resident.def.style === "walker") {
        this.audio.bark();
        if (resident.dog) resident.dog.pose = "bark";
      }
      kind = "bad";
      this.ui.toast("你被一脚送走了！", "bad", 3600);
    } else if (picked.id === "give") {
      faceDelta = GARDEN_RULES.face.residentGift;
      this.applyLifeEffects({ hunger: 30, mood: 3 });
      kind = "good";
    } else if (picked.id === "bless") {
      this.applyLifeEffects({ mood: 20 });
      faceDelta = 2;
      kind = "good";
    } else if (picked.id === "happy" || picked.id === "dance") {
      this.applyLifeEffects({ mood: picked.id === "dance" ? 12 : 15 });
      faceDelta = GARDEN_RULES.face.residentHappy;
      kind = "good";
    } else if (picked.id === "red" || picked.id === "angry" || picked.id === "callCats") {
      faceDelta = GARDEN_RULES.face.residentAngry;
      this.applyLifeEffects({ mood: -4 });
      kind = "bad";
    }
    if (faceDelta) this.addFace(faceDelta, true);
    if (picked.id !== "kick" && picked.id !== "flee") this.audio.meow();
    // 居民短台词（有中文语音自动播报，没有就用拟声嘟囔）。
    const voiceAction: ResidentVoiceAction = action === "none" ? "laugh" : action;
    this.audio.residentVoice(voiceAction, resident.def.style);
    this.ui.toast(`${picked.line}${faceDelta ? `（面子 ${faceDelta > 0 ? "+" : ""}${faceDelta}）` : ""}`, kind, 4300);

    if (picked.id === "callCats") {
      const npc = this.nearestNpc(this.player.pos, 16);
      if (npc && npc.state === "wander" && npc.forcedUntil <= this.time) {
        this.forceNpcPose(npc, "q", 1.5, { lookAt: this.player.pos });
        this.ui.toast(`${npc.def.name}在远处回了一嗓子，先别急着对视。`, "", 2600);
      }
    }
    if (picked.id === "dance") {
      resident.actionStartedAt = this.time;
    }
  }

  private nearestNpc(position: THREE.Vector3, radius: number): NpcCat | null {
    let best: NpcCat | null = null;
    let bestDist = radius;
    for (const npc of this.npcs) {
      if (npc.state === "down" || npc.state === "battle" || npc.state === "duel") continue;
      const d = horizontalDistance(position, npc.pos);
      if (d < bestDist) {
        best = npc;
        bestDist = d;
      }
    }
    return best;
  }

  private forceNpcPose(
    npc: NpcCat,
    pose: CatPose,
    duration: number,
    options: { lookAt?: THREE.Vector3; position?: THREE.Vector3; returnHome?: boolean } = {}
  ): boolean {
    if (npc.state === "battle" || npc.state === "down") return false;
    if (npc.state === "duel") {
      this.cancelDuelFor(npc);
      npc.cooldownUntil = this.time + 5;
    }
    npc.state = "event";
    npc.target = null;
    npc.forcedPose = pose;
    npc.forcedUntil = this.time + duration;
    npc.forcePos = options.position ? options.position.clone() : null;
    npc.eventReturn = options.returnHome ?? Boolean(options.position);
    if (options.position) {
      npc.pos.copy(options.position);
      npc.pos.y = options.position.y;
    }
    if (options.lookAt) {
      npc.yaw = Math.atan2(options.lookAt.x - npc.pos.x, options.lookAt.z - npc.pos.z);
    }
    return true;
  }

  private findOpenPoint(cx: number, cz: number, radius: number): THREE.Vector3 | null {
    for (let i = 0; i < 20; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * radius;
      const x = cx + Math.cos(angle) * r;
      const z = cz + Math.sin(angle) * r;
      if (Math.abs(x) > this.world.bounds - 2 || Math.abs(z) > this.world.bounds - 2) continue;
      if (!this.world.isBlocked(x, z, 0.45)) return new THREE.Vector3(x, 0, z);
    }
    return null;
  }

  // ------------------------------------------------------------ 表现 / HUD

  private updatePlayerVisual(dt: number): void {
    const p = this.player;
    const b = this.battle;
    let pose: CatPose = "idle";
    if (p.flight) pose = "stagger";
    else if (this.state === "down") pose = "dead";
    else if (p.busy) pose = p.busy.pose;
    else if (b) pose = this.fighterPose(b.self);
    else if (p.moving) pose = "walk";
    else if (this.gazeNpc) pose = "stare";

    p.model.group.position.copy(p.pos);
    p.model.group.rotation.y = p.heading;
    p.model.setPose(pose);
    p.model.update(dt);
    p.model.group.visible = !(this.firstPerson && this.started);
  }

  private updateEnemyVisual(dt: number): void {
    const b = this.battle;
    if (!b) return;
    const npc = b.npc;
    npc.model.group.position.copy(npc.pos);
    npc.model.group.position.y = npc.pos.y;
    npc.model.group.rotation.y = npc.yaw;
    npc.model.setPose(this.fighterPose(b.enemy));
    npc.model.update(dt);
  }

  private fighterPose(fighter: Fighter): CatPose {
    if (fighter.hp <= 0) return "dead";
    if (this.battle?.grapple) return "grapple";
    if (fighter.stagger > 0) return "stagger";
    const action = fighter.action;
    if (!action) return "idle";
    switch (action.type) {
      case "q":
        return "q";
      case "c":
        return "c";
      case "g":
        return "g";
      case "x":
        return "x";
      case "attack":
        return fighter.morale >= GARDEN_RULES.maxMorale ? "crit" : "attack";
      case "heavy":
        return "heavy";
      default:
        return "idle";
    }
  }

  private fighterStatus(fighter: Fighter): string {
    if (this.battle?.grapple) return "缠斗中";
    if (fighter.stagger > 0) return "硬直中";
    const action = fighter.action;
    if (!action) return "";
    switch (action.type) {
      case "q":
        return "老吴读条中";
      case "c":
        return "内个连发中（可打断）";
      case "g":
        return "嚼口香糖中（可打断）";
      case "x": {
        const ms = action.t * 1000;
        return ms >= GARDEN_RULES.x.activeStartMs && ms <= GARDEN_RULES.x.activeEndMs ? "哈气防御中" : "准备哈气";
      }
      case "attack":
        return fighter.morale >= GARDEN_RULES.maxMorale ? "暴击出爪" : "出爪";
      case "heavy":
        return "重拍反击";
      default:
        return "";
    }
  }

  private battleHudView(): BattleHudView {
    const b = this.battle;
    if (!b) throw new Error("battle HUD requested without battle");
    return {
      self: {
        name: b.self.name,
        tag: faceTitle(this.player.face),
        hp: b.self.hp,
        maxHp: GARDEN_RULES.maxHp,
        morale: b.self.morale,
        damage: clawDamage(b.self.morale),
        critReady: b.self.morale >= GARDEN_RULES.maxMorale,
        counterReady: b.self.counterReady > 0,
        status: this.fighterStatus(b.self)
      },
      enemy: {
        name: b.enemy.name,
        tag: b.enemy.tag,
        hp: b.enemy.hp,
        maxHp: GARDEN_RULES.maxHp,
        morale: b.enemy.morale,
        damage: clawDamage(b.enemy.morale),
        critReady: b.enemy.morale >= GARDEN_RULES.maxMorale,
        status: this.fighterStatus(b.enemy)
      },
      face: this.player.face
    };
  }

  private hotkeyView(): HotkeyView {
    const b = this.battle;
    const self = b?.self;
    let fLabel = "轻拍";
    if (b?.grapple) fLabel = "狂点";
    else if (self && self.morale >= GARDEN_RULES.maxMorale) fLabel = "暴击";
    else if (self && self.counterReady > 0) fLabel = "重拍";
    return {
      inBattle: Boolean(b),
      fLabel,
      critReady: Boolean(self && self.morale >= GARDEN_RULES.maxMorale),
      counterReady: Boolean(self && self.counterReady > 0),
      grappleActive: Boolean(b?.grapple),
      defending: Boolean(self?.action?.type === "x"),
      cooling: {
        q: Boolean(self && self.cooldowns.q > 0),
        c: Boolean(self && self.cooldowns.c > 0),
        g: Boolean(self && self.cooldowns.g > 0),
        x: Boolean(self && self.cooldowns.x > 0)
      },
      cooldownRatio: {
        q: self ? clamp(self.cooldowns.q / (GARDEN_RULES.q.cooldownMs / 1000), 0, 1) : 0,
        c: self ? clamp(self.cooldowns.c / (GARDEN_RULES.c.cooldownMs / 1000), 0, 1) : 0,
        g: self ? clamp(self.cooldowns.g / (GARDEN_RULES.g.cooldownMs / 1000), 0, 1) : 0,
        x: self ? clamp(self.cooldowns.x / (GARDEN_RULES.x.cooldownMs / 1000), 0, 1) : 0
      }
    };
  }

  private pushHud(): void {
    if (!this.started) return;
    const warning = this.lifeWarning();
    this.ui.setPlayerInfo(this.player.name, faceTitle(this.player.face), this.player.face);
    this.ui.setLife(this.player.life, this.player.face, Math.max(0, this.player.hp), GARDEN_RULES.maxHp, warning);
    this.ui.setBattle(this.battle ? this.battleHudView() : null);
    this.ui.updateHotkeys(this.hotkeyView());
    if (this.battle?.grapple) {
      const g = this.battle.grapple;
      this.ui.setGrapple({
        self: g.selfClicks,
        enemy: g.enemyClicks,
        remaining: Math.max(0, GARDEN_RULES.grapple.durationMs / 1000 - g.t)
      });
    } else {
      this.ui.setGrapple(null);
    }
  }

  private updateHud(dt: number): void {
    if (!this.started) return;
    if (this.state === "down") {
      const tick = Math.ceil(this.downTimer);
      if (tick !== this.lastDownTick) {
        this.lastDownTick = tick;
        this.ui.setDownOverlay(true, `${Math.max(0, tick)} 秒后自己爬起来…`);
      }
    }
    this.hudAcc += dt;
    if (this.hudAcc >= 0.05) {
      this.hudAcc = 0;
      this.pushHud();
    }
    if (this.battle) this.updateEscapeProgressUi();
    this.mapAcc += dt;
    if (this.mapAcc >= 0.12) {
      this.mapAcc = 0;
      if (this.state !== "battle" && this.state !== "menu") this.drawMinimap();
    }
  }

  private updateEscapeProgressUi(): void {
    const b = this.battle;
    if (!b) return;
    // 联机战斗的逃跑读条由 updateNetBattle 单独驱动。
    if (this.netBattle) return;
    if (b.escapeHolding && !b.grapple) {
      this.ui.setInteractProgress("长按 T 脱离战斗…", clamp(b.escapeHold / (GARDEN_RULES.escapeHoldMs / 1000), 0, 1));
    } else if (!b.escapeHolding) {
      const busy = this.player.busy;
      if (!busy) this.ui.setInteractProgress(null, null);
    }
  }

  private drawMinimap(): void {
    const map = this.ui.getMinimapContext();
    if (!map) return;
    const catDots = this.npcs.map((npc) => ({ x: npc.pos.x, z: npc.pos.z, active: npc.state !== "down" }));
    for (const remote of this.remotePlayers.values()) {
      catDots.push({ x: remote.pos.x, z: remote.pos.z, active: remote.state !== "down" });
    }
    this.world.drawMinimap(
      map.ctx,
      map.width,
      map.height,
      { x: this.player.pos.x, z: this.player.pos.z, yaw: this.player.heading },
      catDots,
      this.residents.map((resident) => ({ x: resident.pos.x, z: resident.pos.z })),
      this.time
    );
  }

  updateNameplates(camera: THREE.PerspectiveCamera): void {
    if (!this.started || this.state === "battle" || this.state === "menu") return;
    const { width, height } = getLogicalViewport();
    for (const npc of this.npcs) {
      const worldPos = this.tmpVec.set(npc.pos.x, npc.pos.y + npc.model.height + 0.32, npc.pos.z);
      const visible = this.nameplateVisible(worldPos, camera, 30);
      let x = 0;
      let y = 0;
      if (visible) {
        this.tmpProject.copy(worldPos).project(camera);
        x = (this.tmpProject.x * 0.5 + 0.5) * width;
        y = (-this.tmpProject.y * 0.5 + 0.5) * height;
      }
      this.ui.placeNameplate(`npc-${npc.def.id}`, {
        x,
        y,
        visible: visible && x > 70 && x < width - 70 && y > 34 && y < height - 90,
        target: npc === this.gazeNpc,
        gaze: npc.gazeTimer / (GARDEN_RULES.gazeMs / 1000),
        sub: this.npcSubtitle(npc),
        down: npc.state === "down"
      });
    }
    for (const resident of this.residents) {
      const worldPos = this.tmpVec.set(resident.pos.x, resident.model.height, resident.pos.z);
      const visible = this.nameplateVisible(worldPos, camera, 27);
      let x = 0;
      let y = 0;
      if (visible) {
        this.tmpProject.copy(worldPos).project(camera);
        x = (this.tmpProject.x * 0.5 + 0.5) * width;
        y = (-this.tmpProject.y * 0.5 + 0.5) * height;
      }
      const sub = this.time < resident.mentalUntil ? `精神状态：${resident.mental}` : resident.def.title;
      this.ui.placeNameplate(`resident-${resident.def.id}`, {
        x,
        y,
        visible: visible && x > 70 && x < width - 70 && y > 34 && y < height - 90,
        sub
      });
    }
    for (const remote of this.remotePlayers.values()) {
      const worldPos = this.tmpVec.set(remote.pos.x, remote.pos.y + remote.model.height + 0.32, remote.pos.z);
      const visible = this.nameplateVisible(worldPos, camera, 38);
      let x = 0;
      let y = 0;
      if (visible) {
        this.tmpProject.copy(worldPos).project(camera);
        x = (this.tmpProject.x * 0.5 + 0.5) * width;
        y = (-this.tmpProject.y * 0.5 + 0.5) * height;
      }
      const sub =
        remote.state === "down"
          ? "被拍飞了 · 过会儿回来"
          : remote.state === "battle"
            ? "⚔ 联机猫猫斗中"
            : `🌐 联机 · ${remote.title}`;
      this.ui.placeNameplate(`player-${remote.id}`, {
        x,
        y,
        visible: visible && x > 70 && x < width - 70 && y > 34 && y < height - 90,
        sub
      });
    }
  }

  private npcSubtitle(npc: NpcCat): string {
    if (npc.state === "down") return "被拍飞了 · 过会儿回来";
    if (npc.state === "duel") return npc.emoteUntil > this.time && npc.emote ? npc.emote : "⚔ 猫猫斗中";
    if (npc.goal && npc.goalTimer > 0) {
      return npc.goal === "eat" ? "🍚 干饭中" : npc.goal === "drink" ? "💧 吨吨吨" : "💤 睡觉中";
    }
    if (npc.emoteUntil > this.time && npc.emote) return npc.emote;
    return npc.def.title;
  }

  private nameplateVisible(worldPos: THREE.Vector3, camera: THREE.PerspectiveCamera, maxDistance: number): boolean {
    const dx = worldPos.x - camera.position.x;
    const dy = worldPos.y - camera.position.y;
    const dz = worldPos.z - camera.position.z;
    if (dx * dx + dy * dy + dz * dz > maxDistance * maxDistance) return false;
    this.tmpCameraSpace.copy(worldPos).applyMatrix4(camera.matrixWorldInverse);
    return this.tmpCameraSpace.z < -0.2;
  }

  // ------------------------------------------------------------ 动态交互物 / 临时演员

  private updateDynamicEntries(dt: number): void {
    for (const entry of [...this.world.interactables]) {
      if (!entry.dynamic) continue;
      if (this.player.busy?.entry === entry) continue;
      if (entry.ttl !== undefined) {
        entry.ttl -= dt;
        if (entry.ttl <= 0) {
          this.world.removeInteractable(entry);
        }
      }
    }
  }

  private updateFallingEntries(dt: number): void {
    for (let i = this.fallingEntries.length - 1; i >= 0; i--) {
      const item = this.fallingEntries[i];
      if (!item.entry.mesh) {
        this.fallingEntries.splice(i, 1);
        continue;
      }
      item.elapsed += dt;
      const t = clamp(item.elapsed / item.duration, 0, 1);
      item.entry.mesh.position.y = item.startY * (1 - t * t);
      if (t >= 1) {
        item.entry.mesh.position.y = 0;
        this.fallingEntries.splice(i, 1);
      }
    }
  }

  private clearTemporaryActors(): void {
    for (const temp of this.tempHumans) {
      this.scene.remove(temp.model.group);
      temp.model.dispose();
    }
    this.tempHumans.length = 0;
    for (const temp of this.tempProps) {
      this.scene.remove(temp.object);
    }
    this.tempProps.length = 0;
    this.fallingEntries.length = 0;
  }

  private updateTemporaryActors(dt: number): void {
    for (let i = this.tempHumans.length - 1; i >= 0; i--) {
      const temp = this.tempHumans[i];
      temp.elapsed += dt;
      const t = clamp(temp.elapsed / temp.duration, 0, 1);
      temp.model.group.position.lerpVectors(temp.start, temp.end, t);
      temp.model.group.rotation.y = temp.yaw;
      temp.model.update(dt, "walk", t > 0.35 && t < 0.7 ? "bless" : "none", temp.elapsed);
      if (t >= 1) {
        this.scene.remove(temp.model.group);
        temp.model.dispose();
        this.tempHumans.splice(i, 1);
      }
    }
    for (let i = this.tempProps.length - 1; i >= 0; i--) {
      const temp = this.tempProps[i];
      temp.elapsed += dt;
      const t = clamp(temp.elapsed / temp.duration, 0, 1);
      temp.object.position.lerpVectors(temp.start, temp.end, t);
      temp.object.rotation.x += temp.spin.x * dt;
      temp.object.rotation.y += temp.spin.y * dt;
      temp.object.rotation.z += temp.spin.z * dt;
      if (t >= 1) {
        this.scene.remove(temp.object);
        this.tempProps.splice(i, 1);
      }
    }
  }

  // ------------------------------------------------------------ 主循环

  update(dt: number): void {
    dt = Math.min(dt, 0.05);
    // 演出层与音频不受顿帧影响。
    this.vfx.update(dt);
    this.audio.update(dt);
    this.camPunch = Math.max(0, this.camPunch - dt * 3.2);
    if (!this.started) {
      this.time += dt;
      this.updateNpcs(dt);
      this.updateResidents(dt);
      this.updatePlayerVisual(dt);
      this.updateFallingEntries(dt);
      this.updateTemporaryActors(dt);
      return;
    }
    // 暴击 / 重拍顿帧：短暂冻结模拟，制造“打到了”的手感。
    if (this.hitStop > 0) {
      this.hitStop -= dt;
      return;
    }

    this.time += dt;
    this.shake = Math.max(0, this.shake - dt * 1.5);

    if (this.state === "battle" && this.battle) {
      if (this.netBattle) this.updateNetBattle(dt);
      else this.updateBattle(dt);
    } else if (this.state === "explore") {
      this.updateExplore(dt);
    } else if (this.state === "down") {
      // 联机倒地：位置 / 剩余时间 / 复活全部听服务器的快照。
      if (!this.online) this.updateDown(dt);
    }

    this.updateNpcEcology(dt);
    this.updateNpcs(dt);
    this.updateResidents(dt);
    this.updateNetRemotes(dt);
    this.updatePlayerVisual(dt);
    this.updateEnemyVisual(dt);
    this.updateDynamicEntries(dt);
    this.updateFallingEntries(dt);
    this.updateTemporaryActors(dt);
    this.updateHud(dt);

    if (this.online && this.state === "explore") {
      this.netBridge?.sendMove(
        this.player.pos.x,
        this.player.pos.z,
        this.player.heading,
        this.player.moving || Boolean(this.player.flight),
        faceTitle(this.player.face)
      );
    }
  }

  // ------------------------------------------------------------ 猫猫斗：开始 / 结束

  private beginBattle(npc: NpcCat): void {
    if (this.state !== "explore") return;
    // 联机模式下不进行“本地判定”的 NPC 开战；玩家对手由服务器安排。
    if (this.time < this.gazeLockUntil || npc.state !== "wander" || npc.cooldownUntil > this.time) return;
    this.releaseGaze();

    const p = this.player;
    p.busy = null;
    p.flight = null;
    p.moving = false;

    let dx = npc.pos.x - p.pos.x;
    let dz = npc.pos.z - p.pos.z;
    let dist = Math.hypot(dx, dz);
    if (dist < 0.2) {
      dx = Math.sin(this.cameraYaw);
      dz = Math.cos(this.cameraYaw);
      dist = 1;
    }
    const dirX = dx / dist;
    const dirZ = dz / dist;
    const midX = (p.pos.x + npc.pos.x) / 2;
    const midZ = (p.pos.z + npc.pos.z) / 2;
    const separation = 2.7;
    const selfX = midX - dirX * (separation / 2);
    const selfZ = midZ - dirZ * (separation / 2);
    const enemyX = midX + dirX * (separation / 2);
    const enemyZ = midZ + dirZ * (separation / 2);
    const limit = this.world.bounds - 1;
    if (
      Math.abs(selfX) < limit &&
      Math.abs(selfZ) < limit &&
      Math.abs(enemyX) < limit &&
      Math.abs(enemyZ) < limit &&
      !this.world.isBlocked(selfX, selfZ, 0.34) &&
      !this.world.isBlocked(enemyX, enemyZ, 0.34)
    ) {
      p.pos.set(selfX, 0, selfZ);
      npc.pos.set(enemyX, 0, enemyZ);
    }
    p.pos.y = 0;
    npc.pos.y = 0;
    p.heading = Math.atan2(npc.pos.x - p.pos.x, npc.pos.z - p.pos.z);
    p.targetHeading = p.heading;
    npc.yaw = Math.atan2(p.pos.x - npc.pos.x, p.pos.z - npc.pos.z);
    npc.state = "battle";
    npc.gazeTimer = 0;
    npc.target = null;
    npc.forcedPose = null;
    npc.forcedUntil = 0;
    npc.forcePos = null;
    npc.eventReturn = false;

    this.cameraYaw = p.heading;
    this.cameraPitch = 0.24;
    this.manualLookUntil = 0;
    this.fHeld = false;
    this.fHoldTime = 0;
    this.player.hp = GARDEN_RULES.maxHp;

    const self = this.makeFighter(p.name, faceTitle(p.face), true, p.model);
    const enemy = this.makeFighter(npc.def.name, npc.def.title, false, npc.model);
    this.battle = {
      npc,
      self,
      enemy,
      aiCooldown: 0.75,
      aiPlan: null,
      grapple: null,
      grappleCooldown: 0,
      escapeHolding: false,
      escapeHold: 0,
      enemyHeals: 0,
      finishing: null,
      finishTimer: 0
    };
    this.state = "battle";
    this.ui.setPrompt(null);
    this.ui.setResidentHint(null);
    this.ui.setInteractProgress(null, null);
    this.ui.setDownOverlay(false);
    this.world.setHighlight(null);
    this.audio.chantStop();
    this.audio.fightStart();
    this.audio.setMusic("battle");
    this.vfx.clear();
    this.vfx.ring(p.pos, { color: "#ffe9a8", to: 2.4, life: 0.5 });
    this.vfx.ring(npc.pos, { color: "#ffb4c2", to: 2.4, life: 0.5 });
    this.vfx.burst(new THREE.Vector3(midX, 1.2, midZ), { colors: ["#ffe9a8", "#ffd24a", "#ffffff"], count: 16, speed: 3.2, life: 0.5, size: 0.06 });
    this.camPunch = 0.9;
    this.ui.showCenterBanner("猫猫斗！", `${p.name} vs ${npc.def.name}`, "", 1500);
    this.pushHud();
  }

  private makeFighter(name: string, tag: string, isPlayer: boolean, model: CatModel): Fighter {
    return {
      name,
      tag,
      isPlayer,
      model,
      hp: GARDEN_RULES.maxHp,
      morale: 0,
      action: null,
      stagger: 0,
      counterReady: 0,
      cooldowns: { q: 0, c: 0, g: 0, x: 0 }
    };
  }

  private updateBattle(dt: number): void {
    const b = this.battle;
    if (!b) return;

    b.grappleCooldown = Math.max(0, b.grappleCooldown - dt);
    for (const fighter of [b.self, b.enemy]) {
      fighter.stagger = Math.max(0, fighter.stagger - dt);
      fighter.counterReady = Math.max(0, fighter.counterReady - dt);
      fighter.cooldowns.q = Math.max(0, fighter.cooldowns.q - dt);
      fighter.cooldowns.c = Math.max(0, fighter.cooldowns.c - dt);
      fighter.cooldowns.g = Math.max(0, fighter.cooldowns.g - dt);
      fighter.cooldowns.x = Math.max(0, fighter.cooldowns.x - dt);
    }

    const targetYaw = Math.atan2(b.npc.pos.x - this.player.pos.x, b.npc.pos.z - this.player.pos.z);
    this.player.heading = lerpAngle(this.player.heading, targetYaw, dt * 10);
    // 玩家刚手动转过镜头时先不抢镜头；1.6 秒后再慢慢转回正对对手。
    if (this.time >= this.manualLookUntil) {
      this.cameraYaw = lerpAngle(this.cameraYaw, targetYaw, dt * 5);
      this.cameraPitch += (0.24 - this.cameraPitch) * clamp(dt * 4, 0, 1);
    }

    if (b.finishing) {
      b.finishTimer -= dt;
      this.ui.setGrapple(null);
      if (b.finishTimer <= 0) this.endBattle(b.finishing);
      return;
    }

    this.updateLife(dt, 0.35);

    if (b.grapple) {
      this.updateGrapple(dt);
      return;
    }

    if (b.self.action) this.updateFighterAction(b.self, b.enemy, dt);
    if (b.finishing) return;
    if (b.enemy.action) this.updateFighterAction(b.enemy, b.self, dt);
    if (b.finishing) return;

    // 哈气窗口内，任何正在读条的老吴 / 内个 / 口香糖都会被直接打断。
    if (b.self.action && (b.self.action.type === "q" || b.self.action.type === "c" || b.self.action.type === "g") && this.isHahakiActive(b.enemy)) {
      this.hahakiSuccess(b.enemy, b.self);
    } else if (
      b.enemy.action &&
      (b.enemy.action.type === "q" || b.enemy.action.type === "c" || b.enemy.action.type === "g") &&
      this.isHahakiActive(b.self)
    ) {
      this.hahakiSuccess(b.self, b.enemy);
    }
    if (b.finishing) return;

    if (this.fHeld && b.self.action === null && b.self.stagger <= 0) {
      this.fHoldTime += dt;
      if (this.fHoldTime >= GARDEN_RULES.grapple.holdMs / 1000) {
        this.startGrapple();
        return;
      }
    }

    if (b.escapeHolding) {
      if (b.self.stagger > 0) {
        b.escapeHolding = false;
        b.escapeHold = 0;
      } else {
        b.escapeHold += dt;
        if (b.escapeHold >= GARDEN_RULES.escapeHoldMs / 1000) {
          this.endBattle("escape");
          return;
        }
      }
    } else {
      b.escapeHold = 0;
    }

    b.aiCooldown = Math.max(0, b.aiCooldown - dt);
    if (b.aiPlan) {
      const plan = b.aiPlan;
      if (this.time >= plan.at) {
        b.aiPlan = null;
        const target = plan.target;
        const e = b.enemy;
        const stillCurrent = b.self.action === target;
        const available = e.action === null && e.stagger <= 0 && e.cooldowns.x <= 0;
        if (stillCurrent && available) {
          if (target.type === "q" || target.type === "c" || target.type === "g") {
            this.enemyStartX();
          } else if ((target.type === "attack" || target.type === "heavy") && !target.resolved && target.t < target.windup) {
            this.enemyStartX();
          }
        }
      }
    } else {
      this.updateEnemyAI(dt);
    }
  }

  private updateFighterAction(fighter: Fighter, other: Fighter, dt: number): void {
    const action = fighter.action;
    if (!action) return;
    action.t += dt;
    if (action.type === "q" || action.type === "c" || action.type === "g") {
      if (!action.resolved && action.t >= action.duration) {
        action.resolved = true;
        this.completeCast(fighter, action);
      }
      return;
    }
    if (action.type === "attack" || action.type === "heavy") {
      if (!action.resolved && action.t >= action.windup) {
        action.resolved = true;
        this.resolveActionHit(fighter, other, action);
        if (fighter.action !== action) return;
      }
      if (fighter.action === action && action.t >= action.duration) {
        fighter.action = null;
      }
      return;
    }
    if (fighter.action === action && action.t >= action.duration) {
      fighter.action = null;
    }
  }

  private completeCast(fighter: Fighter, action: BattleAction): void {
    if (fighter.action !== action) return;
    fighter.action = null;
    const head = this.fighterFloatPos(fighter);
    if (action.type === "q" || action.type === "c") {
      let gain: number = action.type === "q" ? GARDEN_RULES.q.morale : GARDEN_RULES.c.morale;
      if (fighter.isPlayer) {
        const lowHunger = this.player.life.hunger < 15;
        const lowEnergy = this.player.life.energy < 12;
        gain = moraleGainFor(action.type, lowHunger, lowEnergy);
      }
      this.vfx.text(`士气 +${gain}`, head, { color: fighter.isPlayer ? "#ffe05a" : "#ffb8c4", size: 0.28, life: 0.8, rise: 0.8 });
      this.audio.combo(gain);
      this.changeMorale(fighter, gain);
      return;
    }
    if (action.type === "g") {
      const before = fighter.hp;
      fighter.hp = Math.min(GARDEN_RULES.maxHp, fighter.hp + GARDEN_RULES.g.heal);
      const healed = Math.round(fighter.hp - before);
      this.vfx.bubbles(new THREE.Vector3(head.x, head.y - 0.25, head.z), fighter.isPlayer ? ["#ffd3e8", "#ffffff", "#b9f5c4"] : undefined);
      this.audio.bubblePop();
      if (healed > 0) this.vfx.text(`+${healed} 战意`, head, { color: "#9df59a", size: 0.3, life: 0.9 });
      if (fighter.isPlayer) {
        this.audio.heal();
        if (healed > 0) {
          this.ui.toast(`嚼完口香糖，战意 +${healed}。`, "good", 2400);
        }
      } else if (healed > 0) {
        this.ui.toast("对方嚼完口香糖，战意回复了。", "bad", 2200);
      }
    }
  }

  /** 某个战斗单位头顶的飘字锚点。 */
  private fighterFloatPos(fighter: Fighter): THREE.Vector3 {
    const model = fighter.model;
    return new THREE.Vector3(model.group.position.x, model.group.position.y + model.height + 0.28, model.group.position.z);
  }

  private castShout(fighter: Fighter, type: "q" | "c" | "g"): void {
    const head = this.fighterFloatPos(fighter);
    const pos = new THREE.Vector3(head.x, head.y - 0.1, head.z);
    if (type === "q") this.vfx.text("老吴～", pos, { color: "#ffd76b", outline: "#4a2a12", size: 0.3, life: 0.72, rise: 0.85 });
    else if (type === "c") this.vfx.text("内个内个内个", pos, { color: "#d8beff", outline: "#33204f", size: 0.25, life: 0.85, rise: 0.7 });
    else this.vfx.text("嚼嚼嚼…", pos, { color: "#ffc3df", outline: "#4d2438", size: 0.26, life: 0.8, rise: 0.6 });
  }

  private changeMorale(fighter: Fighter, delta: number): void {
    const before = fighter.morale;
    fighter.morale = clamp(fighter.morale + delta, 0, GARDEN_RULES.maxMorale);
    if (before < GARDEN_RULES.maxMorale && fighter.morale >= GARDEN_RULES.maxMorale) {
      if (fighter.isPlayer) {
        this.audio.faceUp();
        this.ui.showCenterBanner("士气拉满！", "下一巴掌必定暴击", "", 1000);
        this.ui.toast("士气 100：下一巴掌必暴击，按 F 拍出去！", "good", 3000);
      } else {
        this.ui.toast("对方士气已满，下一巴掌要暴击了！", "bad", 3000);
      }
    }
  }

  private isHahakiActive(fighter: Fighter): boolean {
    const action = fighter.action;
    if (!action || action.type !== "x") return false;
    const ms = action.t * 1000;
    return ms >= GARDEN_RULES.x.activeStartMs && ms <= GARDEN_RULES.x.activeEndMs;
  }

  private playerStartCast(type: "q" | "c" | "g"): boolean {
    const b = this.battle;
    if (!b || b.finishing || b.grapple) return false;
    const self = b.self;
    if (self.action || self.stagger > 0 || self.cooldowns[type] > 0) return false;
    if (type !== "g" && self.morale >= GARDEN_RULES.maxMorale) {
      this.ui.toast("士气已满，先拍出去，别浪费吼叫。", "", 2200);
      return false;
    }
    if (type === "g" && self.hp >= GARDEN_RULES.maxHp) {
      this.ui.toast("战意已满，不用嚼口香糖。", "", 2000);
      return false;
    }

    this.cancelEscape();
    this.fHoldTime = 0;
    const rule = type === "q" ? GARDEN_RULES.q : type === "c" ? GARDEN_RULES.c : GARDEN_RULES.g;
    self.action = { type, t: 0, duration: rule.castMs / 1000, windup: 0, resolved: false };
    self.cooldowns[type] = rule.cooldownMs / 1000;
    if (type === "q") this.audio.laoWu();
    else if (type === "c") this.audio.neiGe();
    else this.audio.gum();
    this.castShout(self, type);

    if (this.isHahakiActive(b.enemy)) {
      this.hahakiSuccess(b.enemy, self);
      return true;
    }
    this.scheduleEnemyReaction(self.action, "cast");
    return true;
  }

  private playerStartX(): boolean {
    const b = this.battle;
    if (!b || b.finishing || b.grapple) return false;
    const self = b.self;
    if (self.action || self.stagger > 0 || self.cooldowns.x > 0) return false;
    this.cancelEscape();
    this.fHoldTime = 0;
    self.action = {
      type: "x",
      t: 0,
      duration: GARDEN_RULES.x.totalMs / 1000,
      windup: 0,
      resolved: false
    };
    self.cooldowns.x = GARDEN_RULES.x.cooldownMs / 1000;
    this.audio.hiss();
    const enemyAction = b.enemy.action;
    if (enemyAction && (enemyAction.type === "q" || enemyAction.type === "c" || enemyAction.type === "g")) {
      this.hahakiSuccess(self, b.enemy);
    }
    return true;
  }

  private playerFAttack(): boolean {
    const b = this.battle;
    if (!b || b.finishing || b.grapple) return false;
    const self = b.self;
    if (self.action || self.stagger > 0) return false;
    const heavy = self.counterReady > 0;
    const rule = GARDEN_RULES.attack;
    const windup = (heavy ? rule.heavyWindupMs : rule.lightWindupMs) / 1000;
    const recovery = (heavy ? rule.heavyRecoveryMs : rule.lightRecoveryMs) / 1000;
    self.action = {
      type: heavy ? "heavy" : "attack",
      t: 0,
      duration: windup + recovery,
      windup,
      resolved: false
    };
    if (heavy) self.counterReady = 0;
    this.cancelEscape();
    this.fHoldTime = 0;
    this.audio.swing();
    this.scheduleEnemyReaction(self.action, "attack");
    return true;
  }

  private startGrapple(): boolean {
    const b = this.battle;
    if (!b || b.finishing || b.grapple || b.grappleCooldown > 0) return false;
    const self = b.self;
    const enemy = b.enemy;
    if (self.stagger > 0 || enemy.stagger > 0) return false;
    if (this.isHahakiActive(enemy)) return false;
    this.cancelEscape();
    self.action = null;
    enemy.action = null;
    b.aiPlan = null;
    const mid = new THREE.Vector3((this.player.pos.x + b.npc.pos.x) / 2, 1.5, (this.player.pos.z + b.npc.pos.z) / 2);
    this.vfx.ring(mid, { color: "#ffd86b", to: 2.3, life: 0.45 });
    this.vfx.text("缠斗！", mid, { color: "#ffd54a", outline: "#5b2312", size: 0.4, life: 0.9 });
    this.camPunch = Math.max(this.camPunch, 0.5);
    b.grapple = {
      t: 0,
      selfClicks: 0,
      enemyClicks: 0,
      lastSelfClick: -99,
      nextEnemyClick: this.time + 0.15
    };
    this.fHeld = false;
    this.fHoldTime = 0;
    this.audio.meow(true);
    this.ui.showCenterBanner("缠斗！", "狂点 F！", "", 1000);
    return true;
  }

  private registerGrappleClick(): void {
    const b = this.battle;
    const grapple = b?.grapple;
    if (!b || !grapple || b.finishing) return;
    if (grapple.selfClicks >= GARDEN_RULES.grapple.maxClicks) return;
    const minInterval = GARDEN_RULES.grapple.minClickIntervalMs / 1000;
    if (this.time - grapple.lastSelfClick < minInterval) return;
    grapple.lastSelfClick = this.time;
    grapple.selfClicks += 1;
    this.audio.combo(grapple.selfClicks);
    if (grapple.selfClicks % 4 === 0) {
      const pos = this.fighterFloatPos(b.enemy);
      this.vfx.burst(new THREE.Vector3(pos.x, pos.y - 0.75, pos.z), {
        colors: ["#fff2c4", "#ffd24a"],
        count: 5,
        speed: 2.2,
        life: 0.3,
        size: 0.05,
        up: 1
      });
    }
  }

  private updateGrapple(dt: number): void {
    const b = this.battle;
    const grapple = b?.grapple;
    if (!b || !grapple) return;
    grapple.t += dt;
    while (this.time >= grapple.nextEnemyClick && grapple.enemyClicks < GARDEN_RULES.grapple.maxClicks) {
      grapple.enemyClicks += 1;
      const interval = Math.max(0.095, 0.18 - this.tunedSkill(b.npc.def) * 0.075 + Math.random() * 0.045);
      grapple.nextEnemyClick += interval;
    }
    if (grapple.t >= GARDEN_RULES.grapple.durationMs / 1000) {
      this.resolveGrapple();
    }
  }

  private resolveGrapple(): void {
    const b = this.battle;
    const grapple = b?.grapple;
    if (!b || !grapple) return;
    const result = grappleResolve(grapple.selfClicks, grapple.enemyClicks);
    b.grapple = null;
    b.grappleCooldown = 1.4;
    b.self.action = null;
    b.enemy.action = null;
    this.fHeld = false;
    this.fHoldTime = 0;
    this.ui.setGrapple(null);

    if (result.winner === "draw") {
      b.self.stagger = Math.max(b.self.stagger, 0.35);
      b.enemy.stagger = Math.max(b.enemy.stagger, 0.35);
      this.audio.meow();
      const mid = new THREE.Vector3((b.self.model.group.position.x + b.enemy.model.group.position.x) / 2, 1.4, (b.self.model.group.position.z + b.enemy.model.group.position.z) / 2);
      this.vfx.text("平局！", mid, { color: "#ffffff", size: 0.38, life: 0.9 });
      this.camPunch = Math.max(this.camPunch, 0.4);
      this.ui.toast(`缠斗平局 ${grapple.selfClicks}:${grapple.enemyClicks}，双方弹开。`, "", 2400);
      return;
    }
    if (result.winner === "self") {
      b.enemy.hp = Math.max(0, b.enemy.hp - result.damage);
      b.enemy.stagger = Math.max(b.enemy.stagger, GARDEN_RULES.grapple.loserStaggerMs / 1000);
      b.enemy.model.flash();
      const hitPos = this.fighterFloatPos(b.enemy);
      this.vfx.text(`-${result.damage}`, new THREE.Vector3(hitPos.x, hitPos.y, hitPos.z), { color: "#ffe05a", size: 0.62, life: 1.0, rise: 1.3 });
      this.vfx.text("甩飞！", new THREE.Vector3(hitPos.x, hitPos.y + 0.5, hitPos.z), { color: "#ff8a4a", outline: "#fff2c4", size: 0.44, life: 1.0 });
      this.vfx.burst(new THREE.Vector3(hitPos.x, hitPos.y - 0.5, hitPos.z), { colors: ["#ffe05a", "#ffb35c", "#ffffff"], count: 22, speed: 4.6, life: 0.6, size: 0.085 });
      this.vfx.ring(b.enemy.model.group.position, { color: "#ffd24a", to: 2.8, life: 0.45 });
      this.hitStop = Math.max(this.hitStop, 0.1);
      this.camPunch = 1;
      this.stats.grappleWins += 1;
      this.syncProfile();
      this.changeMorale(b.self, GARDEN_RULES.grapple.winnerMorale);
      this.addFace(GARDEN_RULES.grapple.winnerFace, true);
      this.audio.whack(true);
      this.audio.faceUp();
      this.shake = 0.3;
      this.ui.flash("#ffe6a4", 0.3, 200);
      this.ui.showCenterBanner("甩飞！", `${result.damage} 伤害 · 士气 +18 · 面子 +2`, "", 1200);
      this.ui.toast(`缠斗获胜 ${grapple.selfClicks}:${grapple.enemyClicks}，把对面甩出去了！`, "good", 3000);
      if (b.enemy.hp <= 0) this.beginFinish("self");
      return;
    }
    b.self.hp = Math.max(0, b.self.hp - result.damage);
    b.self.stagger = Math.max(b.self.stagger, GARDEN_RULES.grapple.loserStaggerMs / 1000);
    b.self.model.flash();
    const selfPos = this.fighterFloatPos(b.self);
    this.vfx.text(`-${result.damage}`, new THREE.Vector3(selfPos.x, selfPos.y, selfPos.z), { color: "#ff8f7a", size: 0.6, life: 1.0, rise: 1.3 });
    this.vfx.burst(new THREE.Vector3(selfPos.x, selfPos.y - 0.5, selfPos.z), { colors: ["#ffb35c", "#ffe05a", "#ffffff"], count: 20, speed: 4.2, life: 0.55, size: 0.08 });
    this.hitStop = Math.max(this.hitStop, 0.1);
    this.camPunch = 1;
    this.changeMorale(b.enemy, GARDEN_RULES.grapple.winnerMorale);
    this.addFace(-1, true);
    this.interruptPlayerInputs();
    this.audio.whack(true);
    this.audio.faceDown();
    this.shake = 0.4;
    this.ui.flash("#ff7b66", 0.42, 260);
    this.ui.toast(`缠斗输了 ${grapple.selfClicks}:${grapple.enemyClicks}，被甩了出去！`, "bad", 3000);
    if (b.self.hp <= 0) this.beginFinish("enemy");
  }

  private startEscapeHold(): void {
    const b = this.battle;
    if (!b || b.finishing || b.grapple) return;
    b.escapeHolding = true;
    b.escapeHold = 0;
    this.fHeld = false;
    this.fHoldTime = 0;
    if (b.self.action) {
      if (b.self.action.type === "q" || b.self.action.type === "c") this.audio.chantStop();
      b.self.action = null;
    }
  }

  private cancelEscape(): void {
    const b = this.battle;
    if (!b) return;
    b.escapeHolding = false;
    b.escapeHold = 0;
  }

  private interruptPlayerInputs(): void {
    const b = this.battle;
    if (b) {
      b.escapeHolding = false;
      b.escapeHold = 0;
    }
    this.fHeld = false;
    this.fHoldTime = 0;
  }

  private scheduleEnemyReaction(action: BattleAction, kind: "attack" | "cast"): void {
    const b = this.battle;
    if (!b || b.aiPlan || b.finishing || b.grapple) return;
    const enemy = b.enemy;
    if (enemy.action || enemy.stagger > 0 || enemy.cooldowns.x > 0) return;
    const tune = AI_TUNING[this.aiDifficulty];
    const skill = this.tunedSkill(b.npc.def);
    let chance = kind === "attack" ? 0.18 + skill * 0.55 : 0.32 + skill * 0.5;
    if (kind === "cast" && action.type === "q") chance -= 0.08;
    chance *= tune.reaction;
    if (Math.random() > clamp(chance, 0, 0.9)) return;
    const reaction = Math.max(0.07, (0.31 - skill * 0.26 + Math.random() * 0.1) / Math.max(0.4, tune.reaction));
    b.aiPlan = { target: action, at: this.time + reaction };
  }

  private enemyStartX(): boolean {
    const b = this.battle;
    if (!b || b.finishing || b.grapple) return false;
    const enemy = b.enemy;
    if (enemy.action || enemy.stagger > 0 || enemy.cooldowns.x > 0) return false;
    enemy.action = {
      type: "x",
      t: 0,
      duration: GARDEN_RULES.x.totalMs / 1000,
      windup: 0,
      resolved: false
    };
    enemy.cooldowns.x = GARDEN_RULES.x.cooldownMs / 1000;
    b.aiCooldown = Math.max(b.aiCooldown, 0.18);
    this.audio.hiss();
    const playerAction = b.self.action;
    if (playerAction && (playerAction.type === "q" || playerAction.type === "c" || playerAction.type === "g")) {
      this.hahakiSuccess(enemy, b.self);
    }
    return true;
  }

  private enemyStartCast(type: "q" | "c" | "g"): boolean {
    const b = this.battle;
    if (!b || b.finishing || b.grapple) return false;
    const enemy = b.enemy;
    if (enemy.action || enemy.stagger > 0 || enemy.cooldowns[type] > 0) return false;
    const tune = AI_TUNING[this.aiDifficulty];
    if (type !== "g" && enemy.morale >= GARDEN_RULES.maxMorale) return false;
    if (type === "g" && (enemy.hp >= GARDEN_RULES.maxHp || b.enemyHeals >= tune.healMax)) return false;
    const rule = type === "q" ? GARDEN_RULES.q : type === "c" ? GARDEN_RULES.c : GARDEN_RULES.g;
    enemy.action = { type, t: 0, duration: rule.castMs / 1000, windup: 0, resolved: false };
    enemy.cooldowns[type] = rule.cooldownMs / 1000;
    b.aiCooldown =
      (type === "q" ? 0.55 + Math.random() * 0.25 : type === "c" ? 0.62 + Math.random() * 0.35 : 1.1 + Math.random() * 0.4) * tune.cooldown;
    if (type === "g") {
      b.enemyHeals += 1;
      this.audio.gum();
    } else if (type === "q") {
      this.audio.meow(true);
    } else {
      this.audio.meow(false);
    }
    this.castShout(enemy, type);
    if (this.isHahakiActive(b.self)) {
      this.hahakiSuccess(b.self, enemy);
    }
    return true;
  }

  private enemyStartAttack(): boolean {
    const b = this.battle;
    if (!b || b.finishing || b.grapple) return false;
    const enemy = b.enemy;
    if (enemy.action || enemy.stagger > 0) return false;
    const heavy = enemy.counterReady > 0;
    const rule = GARDEN_RULES.attack;
    const windup = (heavy ? rule.heavyWindupMs : rule.lightWindupMs) / 1000;
    const recovery = (heavy ? rule.heavyRecoveryMs : rule.lightRecoveryMs) / 1000;
    enemy.action = { type: heavy ? "heavy" : "attack", t: 0, duration: windup + recovery, windup, resolved: false };
    if (heavy) enemy.counterReady = 0;
    b.aiCooldown = (0.55 + Math.random() * 0.4) * AI_TUNING[this.aiDifficulty].cooldown;
    this.audio.swing();
    return true;
  }

  private updateEnemyAI(_dt: number): void {
    const b = this.battle;
    if (!b || b.finishing || b.grapple) return;
    const enemy = b.enemy;
    if (enemy.action || enemy.stagger > 0) return;
    if (b.aiCooldown > 0) return;
    const tune = AI_TUNING[this.aiDifficulty];

    if (enemy.hp / GARDEN_RULES.maxHp < 0.46 && b.enemyHeals < tune.healMax) {
      if (Math.random() < clamp(0.35 + b.npc.def.healer * tune.healer * 0.55, 0, 0.95)) {
        if (this.enemyStartCast("g")) return;
      }
    }
    if (enemy.counterReady > 0) {
      if (this.enemyStartAttack()) return;
    }
    if (enemy.morale >= GARDEN_RULES.maxMorale) {
      if (this.enemyStartAttack()) return;
    }
    const playerLow = b.self.hp < 35;
    const tunedAggression = b.npc.def.aggression * tune.aggression;
    if (enemy.morale >= 20 || playerLow) {
      const chance = (0.48 + tunedAggression * 0.25 + (playerLow ? 0.16 : 0)) * (0.6 + 0.4 * tune.aggression);
      if (Math.random() < chance) {
        if (this.enemyStartAttack()) return;
      }
    }
    const wantsC = Math.random() < b.npc.def.chantPreference;
    if (wantsC) {
      if (this.enemyStartCast("c")) return;
      if (this.enemyStartCast("q")) return;
    } else {
      if (this.enemyStartCast("q")) return;
      if (this.enemyStartCast("c")) return;
    }
    this.enemyStartAttack();
  }

  private hahakiSuccess(defender: Fighter, attacker: Fighter): void {
    const b = this.battle;
    if (!b) return;
    const attackerAction = attacker.action;
    if (!attackerAction) return;
    if (
      attackerAction.type !== "q" &&
      attackerAction.type !== "c" &&
      attackerAction.type !== "g" &&
      attackerAction.type !== "attack" &&
      attackerAction.type !== "heavy"
    ) {
      return;
    }
    if (attackerAction.type === "q" || attackerAction.type === "c") this.audio.chantStop();
    attacker.action = null;
    attacker.stagger = Math.max(attacker.stagger, GARDEN_RULES.x.staggerMs / 1000);
    attacker.counterReady = 0;
    defender.counterReady = GARDEN_RULES.x.counterWindowMs / 1000;
    this.changeMorale(defender, GARDEN_RULES.x.moraleGain);
    if (defender.isPlayer) this.addFace(GARDEN_RULES.face.hahakiSuccess, true);
    if (attacker.isPlayer) this.interruptPlayerInputs();
    attacker.model.flash();
    defender.model.flash();
    const dPos = this.fighterFloatPos(defender);
    const aPos = this.fighterFloatPos(attacker);
    this.vfx.text("哈气！", new THREE.Vector3(dPos.x, dPos.y - 0.2, dPos.z), { color: "#aef0ff", outline: "#123243", size: 0.42, life: 0.85 });
    this.vfx.ring(defender.model.group.position, { color: "#aef0ff", to: 2.1, life: 0.42 });
    this.vfx.burst(new THREE.Vector3(dPos.x, dPos.y - 0.5, dPos.z), { colors: ["#d9f7ff", "#ffffff", "#a9e2ff"], count: 10, speed: 2.2, life: 0.4, size: 0.05 });
    this.vfx.text("防住了！", new THREE.Vector3(aPos.x, aPos.y, aPos.z), { color: "#ffe05a", size: 0.32, life: 0.95 });
    this.camPunch = Math.max(this.camPunch, defender.isPlayer ? 0.75 : 0.4);
    this.hitStop = Math.max(this.hitStop, 0.045);
    if (defender.isPlayer) {
      this.stats.hahaCount += 1;
      this.syncProfile();
    }
    this.audio.counter();
    this.ui.flash(defender.isPlayer ? "#c7f2ff" : "#ffd6aa", 0.34, 240);
    this.ui.toast(
      defender.isPlayer
        ? "哈气成功！打断施法，免费还他一巴掌。"
        : "对方哈气防住了，你的动作被噎了回去。",
      defender.isPlayer ? "good" : "bad",
      3200
    );
    b.aiPlan = null;
    if (!defender.isPlayer) b.aiCooldown = 0.05;
  }

  private resolveActionHit(attacker: Fighter, defender: Fighter, action: BattleAction): void {
    const b = this.battle;
    if (!b || b.finishing) return;
    if (this.isHahakiActive(defender)) {
      this.hahakiSuccess(defender, attacker);
      return;
    }
    const crit = attacker.morale >= GARDEN_RULES.maxMorale;
    const heavy = action.type === "heavy";
    const damage = attackDamage(attacker.morale, { heavy, crit });
    defender.hp = Math.max(0, defender.hp - damage);
    defender.model.flash();
    if (defender.action) {
      if (defender.action.type === "q" || defender.action.type === "c") this.audio.chantStop();
      defender.action = null;
    }
    defender.stagger = Math.max(defender.stagger, GARDEN_RULES.hitStaggerMs / 1000);
    // 类魂式“架势/精力”消耗：满士气暴击清空；其余攻击命中后按轻/重扣士气。
    if (crit) attacker.morale = 0;
    else {
      const cost = heavy ? GARDEN_RULES.attack.heavyMoraleCost : GARDEN_RULES.attack.lightMoraleCost;
      attacker.morale = clamp(attacker.morale - cost, 0, GARDEN_RULES.maxMorale);
    }

    // ---- 打击演出：飘字、爪痕、火花、顿帧、镜头冲击 ----
    const hitPos = this.fighterFloatPos(defender);
    const bodyPos = new THREE.Vector3(defender.model.group.position.x, 0.85, defender.model.group.position.z);
    this.vfx.text(`-${damage}`, new THREE.Vector3(hitPos.x, hitPos.y - 0.05, hitPos.z), {
      color: crit ? "#ffe05a" : heavy ? "#ffd08a" : "#ffffff",
      outline: crit ? "#8c2a10" : "#231a12",
      size: crit ? 0.8 : heavy ? 0.58 : 0.48,
      life: crit ? 1.1 : 0.85,
      rise: crit ? 1.5 : 1.05
    });
    if (crit) {
      this.vfx.text("暴击！", new THREE.Vector3(hitPos.x - 0.1, hitPos.y + 0.55, hitPos.z), {
        color: "#ff5a3c",
        outline: "#fff2c4",
        size: 0.42,
        life: 1.05,
        rise: 1.1
      });
    }
    const hitYaw = Math.atan2(
      defender.model.group.position.x - attacker.model.group.position.x,
      defender.model.group.position.z - attacker.model.group.position.z
    );
    this.vfx.slash(bodyPos, hitYaw, crit ? "#ffd24a" : "#fff6dc");
    this.vfx.burst(bodyPos, {
      colors: crit ? ["#ffe05a", "#ff9a52", "#ffffff", "#ff5a3c"] : heavy ? ["#ffe6a8", "#ffb35c", "#ffffff"] : ["#fff6dc", "#ffd98c", "#ffffff"],
      count: crit ? 26 : heavy ? 16 : 11,
      speed: crit ? 5 : heavy ? 3.8 : 3,
      life: crit ? 0.65 : 0.45,
      size: crit ? 0.09 : 0.07,
      up: crit ? 1.8 : 1.2
    });
    this.vfx.ring(defender.model.group.position, { color: crit ? "#ffd24a" : "#fff0c4", to: crit ? 2.6 : 1.7, life: 0.36 });
    this.hitStop = Math.max(this.hitStop, crit ? 0.11 : heavy ? 0.06 : 0.025);
    this.camPunch = Math.max(this.camPunch, crit ? 1 : heavy ? 0.65 : 0.35);
    if (defender.isPlayer) {
      this.interruptPlayerInputs();
      this.shake = Math.max(this.shake, crit ? 0.45 : 0.32);
      this.ui.flash("#ff7b66", crit ? 0.45 : 0.34, 240);
    } else {
      this.shake = Math.max(this.shake, crit ? 0.35 : 0.2);
      this.ui.flash("#ffe9b0", crit ? 0.3 : 0.18, 170);
      b.aiPlan = null;
    }

    if (crit) this.audio.crit();
    else this.audio.whack(action.type === "heavy");

    if (crit) {
      // 玩家打出的暴击用 3D 漫画飘字；挨打时保留中央大字提醒。
      if (!attacker.isPlayer) this.ui.showCenterBanner("挨了暴击！", `-${damage}`, "danger", 850);
    } else if (attacker.isPlayer && action.type === "heavy") {
      this.ui.toast("免费还他一巴掌，重拍命中！", "good", 1800);
    }

    if (defender.hp <= 0) {
      this.beginFinish(attacker.isPlayer ? "self" : "enemy");
    }
  }

  private beginFinish(winner: "self" | "enemy"): void {
    const b = this.battle;
    if (!b || b.finishing) return;
    b.finishing = winner === "self" ? "win" : "lose";
    b.finishTimer = 0.85;
    b.grapple = null;
    b.aiPlan = null;
    b.self.action = null;
    b.enemy.action = null;
    b.escapeHolding = false;
    b.escapeHold = 0;
    this.fHeld = false;
    this.fHoldTime = 0;
    this.ui.setGrapple(null);
    this.ui.setInteractProgress(null, null);
    this.audio.chantStop();
    // KO 慢镜头：顿帧 + 拉近 + 冲击环。
    this.hitStop = Math.max(this.hitStop, 0.16);
    this.camPunch = 1.25;
    this.shake = Math.max(this.shake, 0.5);
    const loser = winner === "self" ? b.enemy : b.self;
    const winPos = winner === "self" ? b.self : b.enemy;
    const loserHead = this.fighterFloatPos(loser);
    this.vfx.ring(loser.model.group.position, { color: "#ffd24a", to: 3.2, life: 0.55 });
    this.vfx.text("KO！", new THREE.Vector3(loserHead.x, loserHead.y + 0.3, loserHead.z), { color: "#ff5a3c", outline: "#fff2c4", size: 0.8, life: 1.25, rise: 0.9 });
    this.vfx.burst(loserHead, { colors: ["#ffe05a", "#ffb35c", "#ffffff"], count: 26, speed: 5.2, life: 0.7, size: 0.095, up: 1.8 });
    if (winner === "self") this.vfx.confetti(new THREE.Vector3(winPos.model.group.position.x, 1.6, winPos.model.group.position.z));
    this.audio.crit();
  }

  private endBattle(outcome: "win" | "lose" | "escape"): void {
    const b = this.battle;
    if (!b) return;
    this.audio.chantStop();
    this.audio.setMusic("explore");
    this.battle = null;
    this.fHeld = false;
    this.fHoldTime = 0;
    this.player.busy = null;
    this.player.flight = null;
    this.player.moving = false;
    this.ui.setBattle(null);
    this.ui.setGrapple(null);
    this.ui.setInteractProgress(null, null);
    this.gazeLockUntil = this.time + GARDEN_RULES.battleCooldownMs / 1000;
    if (this.nextEventAt < this.time + 10) this.nextEventAt = this.time + 10;

    if (outcome === "win") {
      this.state = "explore";
      this.player.hp = GARDEN_RULES.maxHp;
      this.player.life.mood = clamp(this.player.life.mood + 8, 0, 100);
      this.player.life.energy = clamp(this.player.life.energy - 4, 0, 100);
      this.stats.wins += 1;
      this.stats.streak += 1;
      if (this.stats.streak > this.stats.bestStreak) this.stats.bestStreak = this.stats.streak;
      if (this.stats.streak === 3 || this.stats.streak === 5) {
        this.vfx.text(`${this.stats.streak} 连胜！`, new THREE.Vector3(this.player.pos.x, 2.3, this.player.pos.z), { color: "#ffd54a", outline: "#5b2312", size: 0.42, life: 1.6 });
      }
      this.addFace(GARDEN_RULES.face.win, true);
      this.syncProfile();
      this.audio.win();
      this.audio.cheer();
      this.audio.faceUp();
      b.npc.state = "down";
      b.npc.downTimer = GARDEN_RULES.npcRecoverMs / 1000;
      b.npc.cooldownUntil = this.time + 5;
      b.npc.target = null;
      b.npc.goal = null;
      b.npc.goalTarget = null;
      b.npc.goalEntry = null;
      b.npc.goalTimer = 0;
      b.npc.model.setPose("dead");
      this.ui.showCenterBanner("拿下！", "面子 +5", "", 1500);
      this.ui.toast(`你把${b.npc.def.name}拍趴了！面子 +5。`, "good", 3600);
      this.player.model.setPose("idle");
    } else if (outcome === "lose") {
      this.state = "down";
      this.downTimer = 2.8;
      this.lastDownTick = -1;
      this.firstPerson = false;
      this.player.hp = 0;
      this.player.life.mood = clamp(this.player.life.mood - 12, 0, 100);
      this.player.life.energy = clamp(this.player.life.energy - 10, 0, 100);
      this.stats.losses += 1;
      this.stats.streak = 0;
      this.addFace(GARDEN_RULES.face.lose, true);
      this.syncProfile();
      this.vfx.dust(new THREE.Vector3(this.player.pos.x, 0.3, this.player.pos.z), 14);
      this.audio.lose();
      this.audio.faceDown();
      b.npc.state = "wander";
      b.npc.cooldownUntil = this.time + 5;
      b.npc.target = null;
      b.npc.model.setPose("idle");
      this.player.model.setPose("dead");
      this.ui.setDownOverlay(true, "3 秒后自己爬起来…");
      this.ui.toast("你被拍飞了…面子 -3。", "bad", 3200);
    } else {
      this.state = "explore";
      this.player.hp = GARDEN_RULES.maxHp;
      this.player.life.mood = clamp(this.player.life.mood - 4, 0, 100);
      this.stats.escapes += 1;
      this.stats.streak = 0;
      this.addFace(GARDEN_RULES.face.escape, true);
      this.syncProfile();
      this.vfx.dust(new THREE.Vector3(this.player.pos.x, 0.3, this.player.pos.z), 12);
      this.vfx.text("溜了溜了", new THREE.Vector3(this.player.pos.x, 2.0, this.player.pos.z), { color: "#e8f4ff", size: 0.36, life: 1.1 });
      this.audio.faceDown();
      let dx = this.player.pos.x - b.npc.pos.x;
      let dz = this.player.pos.z - b.npc.pos.z;
      const length = Math.hypot(dx, dz) || 1;
      dx /= length;
      dz /= length;
      const moved = this.world.resolveMovement(this.player.pos.x, this.player.pos.z, dx * 3.2, dz * 3.2, 0.34);
      this.player.pos.set(moved.x, 0, moved.z);
      b.npc.state = "wander";
      b.npc.cooldownUntil = this.time + 4;
      b.npc.target = null;
      b.npc.model.setPose("idle");
      this.player.model.setPose("idle");
      this.ui.showCenterBanner("溜了溜了", "面子 -3", "", 1200);
      this.ui.toast("你成功脱离战斗，面子 -3。", "bad", 3000);
    }
    this.cameraPitch = 0.28;
    this.manualLookUntil = 0;
    this.player.targetHeading = this.cameraYaw;
    this.ui.hideProgressUi();
    this.pushHud();
  }

  private updateDown(dt: number): void {
    this.downTimer -= dt;
    if (this.downTimer > 0) return;
    this.state = "explore";
    this.player.hp = GARDEN_RULES.maxHp;
    this.player.pos.copy(this.world.spawnPoint);
    this.player.pos.y = 0;
    this.player.heading = Math.PI;
    this.player.targetHeading = Math.PI;
    this.player.busy = null;
    this.player.flight = null;
    this.firstPerson = false;
    this.cameraYaw = Math.PI;
    this.cameraPitch = 0.28;
    this.downTimer = 0;
    this.gazeLockUntil = this.time + 2.5;
    this.ui.setDownOverlay(false);
    this.ui.toast("你抖了抖毛，又是一条好猫。", "good", 3200);
  }

  // ------------------------------------------------------------ 随机神人事件

  private buildEventDefs(): GardenEventDef[] {
    return [
      {
        id: "squareDance",
        title: "广场舞突然开跳",
        desc: "音响一开，整个广场都开始抖腿。",
        run: () => {
          const end = this.time + 7;
          for (const resident of this.residents) {
            if (resident.def.style !== "auntie") continue;
            resident.action = "dance";
            resident.actionStartedAt = this.time;
            resident.actionUntil = end;
            resident.target = null;
            resident.mental = "正在等下一拍";
            resident.mentalUntil = end + 1.5;
          }
          const banban = this.npcs.find((npc) => npc.def.id === "banban");
          if (banban) this.forceNpcPose(banban, "dance", 6, { lookAt: this.player.pos });
          this.applyLifeEffects({ mood: 12 });
          if (horizontalDistance(this.player.pos, new THREE.Vector3(0, 8, 0)) < 28) this.addFace(1);
          this.ui.toast("阿姨们把音响开到最大，你忍不住跟着抖了两下。", "good", 3800);
        }
      },
      {
        id: "catStare",
        title: "猫群集体对视",
        desc: "没有一只猫知道接下来该干嘛，但气氛已经到位了。",
        run: () => {
          const candidates = this.npcs
            .filter(
              (npc) =>
                npc.state === "wander" &&
                npc.forcedUntil <= this.time &&
                npc.cooldownUntil <= this.time &&
                npc !== this.gazeNpc
            )
            .sort((a, b) => horizontalDistance(a.pos, this.player.pos) - horizontalDistance(b.pos, this.player.pos))
            .slice(0, 4);
          for (let i = 0; i + 1 < candidates.length; i += 2) {
            const a = candidates[i];
            const b = candidates[i + 1];
            this.forceNpcPose(a, "stare", 4.4, { lookAt: b.pos });
            this.forceNpcPose(b, "stare", 4.4, { lookAt: a.pos });
          }
          this.applyLifeEffects({ mood: 5 });
          this.ui.toast(
            candidates.length >= 2 ? "几只猫突然开始两两对视，空气安静得能听见尾巴甩。" : "附近没有足够的猫，只有一只猫对空气发了会儿呆。",
            "",
            3800
          );
        }
      },
      {
        id: "deliverySpill",
        title: "外卖小哥把饭撒了一地",
        desc: "八栋楼的外卖同时扣在地上，猫的年度盛宴。",
        run: () => {
          const delivery = this.residents.find((resident) => resident.def.id === "delivery");
          if (delivery) this.setResidentAction(delivery, "red", 1.8, "正在捡饭");
          for (let i = 0; i < 4; i++) {
            const point = this.findOpenPoint(0, 12, 7);
            if (point) {
              this.spawnEventFood("dish", point.x, point.z, "撒在地上的外卖", { hunger: 24, mood: 3 }, "外卖虽然撒了，但猫不管这个。饱食 +24。", 34);
            }
          }
          this.ui.toast("外卖小哥原地破防，猫们已经围了过去。", "good", 3600);
        }
      },
      {
        id: "fishDrop",
        title: "菜市场鱼掉出来了",
        desc: "一条、两条、三条……小猫钓鱼，愿者上钩。",
        run: () => {
          for (let i = 0; i < 3; i++) {
            const point = this.findOpenPoint(-27, 34, 5.5);
            if (point) {
              this.spawnEventFood("fish", point.x, point.z, "市场掉出来的鱼", { hunger: 28, mood: 4 }, "鱼还是新鲜的！饱食 +28，心情 +4。", 34);
            }
          }
          this.ui.toast("菜市场一阵骚动，猫的鼻子先动了。", "good", 3600);
        }
      },
      {
        id: "whiteRobePass",
        title: "神秘白衣居士路过",
        desc: "他什么都没说，但你觉得今天会有好运。",
        run: () => {
          this.spawnWhiteRobePass();
          this.applyLifeEffects({ mood: 15 });
          this.addFace(2);
          this.ui.toast("白衣居士从广场边飘过，你感觉自己被开了光。", "good", 3800);
        }
      },
      {
        id: "broadcast",
        title: "小区广播找猫",
        desc: "幸福花园广播站：请某某小猫到广场领取小鱼干。",
        run: () => {
          this.audio.announce(`幸福花园广播：${this.player.name}，请到广场领小鱼干。`);
          const point = this.findOpenPoint(0, 18, 5);
          if (point) {
            this.spawnEventFood("fish", point.x, point.z, "广播里的小鱼干", { hunger: 30, mood: 5 }, "广播都念你名字了，面子 +1。饱食 +30。", 34);
          }
          this.addFace(1);
          this.ui.toast("全小区都听见了你的名字。", "good", 3600);
        }
      },
      {
        id: "boxRain",
        title: "天降纸箱",
        desc: "收废品的大爷一哆嗦，纸箱从天而降，里面还掉出零食。",
        run: () => {
          for (let i = 0; i < 3; i++) {
            const angle = Math.random() * Math.PI * 2;
            const radius = 2.8 + Math.random() * 5.5;
            const x = this.player.pos.x + Math.cos(angle) * radius;
            const z = this.player.pos.z + Math.sin(angle) * radius;
            if (Math.abs(x) > this.world.bounds - 3 || Math.abs(z) > this.world.bounds - 3) continue;
            if (this.world.isBlocked(x, z, 0.6)) continue;
            this.spawnEventFood("box", x, z, "天降纸箱里的零食", { hunger: 26, mood: 4 }, "纸箱里居然有吃的。饱食 +26。", 30, true);
          }
          this.ui.toast("纸箱落地砰砰响，没有一个砸到猫。", "", 3600);
        }
      },
      {
        id: "catSpeech",
        title: "某猫站在车顶演讲",
        desc: "车顶哲学家发表重要讲话：猫生而平等，但饭盆要分大小。",
        run: () => {
          const speaker = this.npcs.find((npc) => npc.def.id === "zhexue") ?? this.npcs.find((npc) => npc.state === "wander");
          if (speaker) {
            if (this.gazeNpc === speaker) this.releaseGaze();
            this.forceNpcPose(speaker, "talk", 8, {
              position: this.world.vanRoof,
              lookAt: new THREE.Vector3(0, 0, 20),
              returnHome: true
            });
            for (const resident of this.residents) {
              if (horizontalDistance(resident.pos, speaker.pos) < 16 && resident.actionUntil <= this.time) {
                this.setResidentAction(resident, "laugh", 3.0, "正在听演讲");
              }
            }
            const point = this.findOpenPoint(34, 27, 5);
            if (point) {
              this.spawnEventFood("fish", point.x, point.z, "车顶演讲的贡品", { hunger: 24, mood: 5 }, "听完演讲还有鱼吃。饱食 +24，心情 +5。", 36);
            }
          }
          this.addFace(1);
          this.applyLifeEffects({ mood: 5 });
          this.ui.toast("面包车顶传来抑扬顿挫的猫叫，居民们居然听懂了。", "", 4000);
        }
      },
      {
        id: "massStare",
        title: "居民集体围观",
        desc: "你成了全小区最靓的仔，虽然不知道他们到底在看什么。",
        run: () => {
          for (const resident of this.residents) {
            resident.action = "laugh";
            resident.actionStartedAt = this.time;
            resident.actionUntil = this.time + 4;
            resident.target = null;
            resident.mental = "正在围观";
            resident.mentalUntil = this.time + 5.5;
            resident.yaw = Math.atan2(this.player.pos.x - resident.pos.x, this.player.pos.z - resident.pos.z);
          }
          this.applyLifeEffects({ mood: 5 });
          this.addFace(2);
          this.ui.toast("居民们整齐地转过头，你下意识坐直了一点。", "good", 3800);
        }
      },
      {
        id: "catKing",
        title: "猫王争霸赛预告",
        desc: "居委会公告：猫王争霸赛即将开始，冠军奖品已放在广场。",
        run: () => {
          const point = this.findOpenPoint(0, 15, 3);
          if (point) {
            this.spawnEventFood(
              "fish",
              point.x,
              point.z,
              "猫王争霸赛奖品",
              { hunger: 60, mood: 8, face: 2 },
              "你把冠军奖品吃了！饱食 +60，心情 +8，面子 +2。",
              48
            );
          }
          this.ui.toast("广场中央出现一条超级大鱼，写着“冠军奖品”。", "good", 3600);
          // 猫王争霸赛预热：广场附近两只猫先打一场“揭幕战”。
          const brawlers = this.npcs
            .filter((npc) => npc.state === "wander" && !npc.goal && npc.forcedUntil <= this.time && npc.cooldownUntil <= this.time && npc !== this.gazeNpc)
            .sort((a, b) => horizontalDistance(a.pos, new THREE.Vector3(0, 0, 15)) - horizontalDistance(b.pos, new THREE.Vector3(0, 0, 15)));
          if (brawlers.length >= 2) {
            this.startNpcDuel(brawlers[0], brawlers[1]);
            this.ui.toast(`${brawlers[0].def.name}和${brawlers[1].def.name}已经为了奖品先打起来了！`, "", 4200);
          }
        }
      },
      {
        id: "windLid",
        title: "垃圾桶盖被风吹走了",
        desc: "一个盖子飞过整个广场，后面追着一位大爷。",
        run: () => {
          const lid = new THREE.Group();
          const disc = new THREE.Mesh(
            new THREE.CylinderGeometry(0.55, 0.55, 0.08, 14),
            new THREE.MeshStandardMaterial({ color: "#4f5558", roughness: 0.65, metalness: 0.15, flatShading: true })
          );
          const handle = new THREE.Mesh(
            new THREE.TorusGeometry(0.12, 0.035, 5, 10),
            new THREE.MeshStandardMaterial({ color: "#34383a", roughness: 0.7, flatShading: true })
          );
          handle.position.y = 0.13;
          lid.add(disc, handle);
          const start = new THREE.Vector3(-46, 1.25, 28);
          const end = new THREE.Vector3(28, 0.25, 38);
          lid.position.copy(start);
          this.scene.add(lid);
          this.tempProps.push({
            object: lid,
            start,
            end,
            elapsed: 0,
            duration: 9,
            spin: new THREE.Vector3(3.1, 1.4, 2.4)
          });
          const grandpa = this.residents.find((resident) => resident.def.id === "grandpa");
          if (grandpa) this.setResidentAction(grandpa, "flee", 2.2, "正在追桶盖");
          this.applyLifeEffects({ mood: 5 });
          this.ui.toast("桶盖“哐当”一声飞走，大爷在后面追出了残影。", "", 3800);
        }
      },
      {
        id: "treeCut",
        title: "绿化工砍树",
        desc: "树枝掉了一地，没有猫受伤，只有猫薄荷被震出来了。",
        run: () => {
          const start = new THREE.Vector3(18, 7.2, 39);
          const end = new THREE.Vector3(17.2, 0.3, 38.2);
          const branch = new THREE.Group();
          const trunk = new THREE.Mesh(
            new THREE.CylinderGeometry(0.14, 0.2, 3.4, 6),
            new THREE.MeshStandardMaterial({ color: "#705035", roughness: 1, flatShading: true })
          );
          trunk.rotation.z = Math.PI / 2;
          const leaves = new THREE.Mesh(
            new THREE.IcosahedronGeometry(0.9, 1),
            new THREE.MeshStandardMaterial({ color: "#4f8140", roughness: 1, flatShading: true })
          );
          leaves.position.x = 1.4;
          branch.add(trunk, leaves);
          branch.position.copy(start);
          this.scene.add(branch);
          this.tempProps.push({
            object: branch,
            start,
            end,
            elapsed: 0,
            duration: 2.2,
            spin: new THREE.Vector3(0, 0.4, -1.25)
          });
          for (let i = 0; i < 3; i++) {
            const point = this.findOpenPoint(18, 37, 5.5);
            if (point) {
              this.spawnEventFood("box", point.x, point.z, "树枝堆里的猫薄荷", { hunger: 16, mood: 8 }, "你在树枝堆里翻到了猫薄荷。心情 +8。", 30);
            }
          }
          this.ui.toast("树枝倒下的声音很吓人，但没人受伤，猫薄荷倒是掉了一地。", "", 3800);
        }
      }
    ];
  }

  private spawnEventFood(
    kind: "dish" | "fish" | "box",
    x: number,
    z: number,
    label: string,
    effects: LifeEffects,
    toast: string,
    ttl = 30,
    falling = false
  ): Interactable | null {
    const entry = this.world.spawnDynamicFood(kind, x, z, label, effects, toast);
    entry.ttl = ttl;
    if (falling && entry.mesh) {
      const group = entry.mesh;
      group.position.y = 9;
      group.rotation.y = Math.random() * Math.PI * 2;
      this.fallingEntries.push({ entry, elapsed: 0, duration: 0.72, startY: 9 });
      entry.cooldownUntil = this.time + 0.9;
    } else if (entry.mesh) {
      entry.mesh.rotation.y = Math.random() * Math.PI * 2;
    }
    return entry;
  }

  private spawnWhiteRobePass(): void {
    const forwardX = Math.sin(this.cameraYaw);
    const forwardZ = Math.cos(this.cameraYaw);
    const center = this.findOpenPoint(this.player.pos.x + forwardX * 4.5, this.player.pos.z + forwardZ * 4.5, 3.2) ?? this.player.pos.clone();
    const rightX = -Math.cos(this.cameraYaw);
    const rightZ = Math.sin(this.cameraYaw);
    const start = new THREE.Vector3(center.x + rightX * 4.2, 0, center.z + rightZ * 4.2);
    const end = new THREE.Vector3(center.x - rightX * 4.2, 0, center.z - rightZ * 4.2);
    const model = new HumanModel("whiteRobe", "#f2f0e9", "#e7e3d8");
    model.group.position.copy(start);
    const yaw = Math.atan2(end.x - start.x, end.z - start.z);
    model.group.rotation.y = yaw;
    this.scene.add(model.group);
    this.tempHumans.push({ model, start, end, elapsed: 0, duration: 7.2, yaw });
  }

  triggerEvent(id?: string): boolean {
    if (this.state !== "explore") return false;
    let def: GardenEventDef | undefined;
    if (id) {
      def = this.eventDefs.find((item) => item.id === id);
    } else {
      const pool = this.eventDefs.filter((item) => item.id !== this.lastEventId);
      def = randomFrom(pool.length ? pool : this.eventDefs);
    }
    if (!def) return false;
    // 神人事件优先：正在互殴的猫先停下来看热闹。
    this.cancelAllDuels();
    this.lastEventId = def.id;
    this.stats.events += 1;
    this.syncProfile();
    def.run();
    this.ui.showEvent(def.title, def.desc, 4700);
    this.audio.eventBell();
    this.audio.cheer();
    this.vfx.ring(new THREE.Vector3(this.player.pos.x, 0, this.player.pos.z), { color: "#ffd86b", to: 3.4, life: 0.6 });
    this.vfx.confetti(new THREE.Vector3(this.player.pos.x, 2.2, this.player.pos.z));
    this.nextEventAt = this.time + 120 + Math.random() * 180;
    this.pushHud();
    return true;
  }

  /** HUD 上的“🎲 事件”演示按钮：手动召唤一个随机神人事件，30 秒冷却。 */
  triggerDemoEvent(): boolean {
    if (this.state !== "explore") return false;
    if (this.time < this.nextManualEventAt) {
      this.ui.toast(`神人事件冷却中，还要 ${Math.ceil(this.nextManualEventAt - this.time)} 秒。`, "", 1800);
      return false;
    }
    const ok = this.triggerEvent();
    if (ok) this.nextManualEventAt = this.time + 30;
    return ok;
  }

  // ------------------------------------------------------------ 联机模式（garden3d）

  /** 进入 / 退出联机：传入 bridge 进入在线模式，传 null 回到单机。 */
  setOnline(bridge: GardenNetBridge | null, selfId = ""): void {
    if (!bridge) {
      const hadNetBattle = this.netBattle;
      this.online = false;
      this.netBridge = null;
      this.netSelfId = "";
      this.netSnapshot = null;
      for (const id of [...this.remotePlayers.keys()]) this.removeRemote(id);
      if (hadNetBattle) {
        this.endNetBattleLocal();
        if (this.state === "battle") this.state = "explore";
        this.ui.setDownOverlay(false);
      }
      this.netFDown = false;
      this.netTHold = false;
      this.netLocalEscape = 0;
      this.ui.setNetStatus(null);
      return;
    }
    this.online = true;
    this.netBridge = bridge;
    this.netSelfId = selfId || bridge.sessionId;
    this.releaseGaze();
    this.netFDown = false;
    this.netTHold = false;
    this.netLocalEscape = 0;
    this.ui.setNetStatus("联机中", "online");
    this.ui.toast("已进入联机小区：和其他猫对视 1 秒自动开战！", "good", 4200);
    this.vfx.text("联机模式！", new THREE.Vector3(this.player.pos.x, 2.2, this.player.pos.z), { color: "#a9ecff", outline: "#123243", size: 0.42, life: 1.5 });
  }

  private createRemote(p: NetPlayerSnapshot): RemotePlayer {
    const src = p.appearance ?? {
      fur: "#e89a52",
      pattern: "tabby",
      eye: "#e8b53f",
      accessory: "none",
      size: 1,
      tail: "long",
      ears: "normal"
    };
    const appearance: Appearance = {
      name: p.name,
      fur: src.fur,
      pattern: src.pattern as Appearance["pattern"],
      eye: src.eye,
      accessory: src.accessory as Appearance["accessory"],
      size: src.size,
      tail: src.tail as Appearance["tail"],
      ears: src.ears as Appearance["ears"]
    };
    const model = new CatModel(appearance);
    const pos = new THREE.Vector3(p.x, 0, p.z);
    model.group.position.copy(pos);
    model.group.rotation.y = p.yaw;
    this.scene.add(model.group);
    this.ui.addNameplate(`player-${p.id}`, "cat", p.name, p.title);
    return {
      id: p.id,
      name: p.name,
      title: p.title,
      model,
      pos,
      yaw: p.yaw,
      targetYaw: p.yaw,
      tx: p.x,
      tz: p.z,
      state: p.state,
      moving: p.moving,
      actionType: p.action?.type ?? null,
      stagger: 0,
      hp: p.hp,
      morale: p.morale,
      opponentId: p.opponentId,
      grapple: false,
      samples: [],
      smoothSpeed: 0,
      appliedPose: "idle",
      pendingPose: null,
      pendingPoseSince: 0
    };
  }

  private removeRemote(id: string): void {
    const remote = this.remotePlayers.get(id);
    if (!remote) return;
    this.scene.remove(remote.model.group);
    remote.model.dispose();
    this.ui.removeNameplate(`player-${id}`);
    this.remotePlayers.delete(id);
  }

  /** 服务器快照 → 远端玩家模型 / 本地玩家的权威状态机。 */
  applyNetSnapshot(snap: Garden3DSnapshot): void {
    if (!this.online) return;
    this.netSnapshot = snap;
    const nowMs = performance.now();
    if (this.netLastRecvAt > 0 && this.netLastServerTime > 0) {
      const recvGap = nowMs - this.netLastRecvAt;
      const serverGap = snap.serverTime - this.netLastServerTime;
      const rawJitter = Math.abs(recvGap - serverGap);
      this.netJitter = this.netJitter > 0 ? this.netJitter * 0.8 + rawJitter * 0.2 : rawJitter;
    }
    this.netLastServerTime = snap.serverTime;
    this.netLastRecvAt = nowMs;
    if (snap.selfId) this.netSelfId = snap.selfId;
    const seen = new Set<string>();
    const grappleIds = snap.battle?.grapple ? new Set([snap.battle.grapple.a, snap.battle.grapple.b]) : null;
    for (const p of snap.players) {
      if (p.id === this.netSelfId) continue;
      seen.add(p.id);
      let remote = this.remotePlayers.get(p.id);
      if (!remote) {
        remote = this.createRemote(p);
        this.remotePlayers.set(p.id, remote);
      }
      remote.name = p.name;
      remote.title = p.title;
      remote.tx = p.x;
      remote.tz = p.z;
      remote.targetYaw = p.yaw;
      remote.state = p.state;
      remote.moving = p.moving;
      remote.actionType = p.action?.type ?? null;
      remote.stagger = p.stagger;
      remote.hp = p.hp;
      remote.morale = p.morale;
      remote.opponentId = p.opponentId;
      remote.grapple = Boolean(grappleIds && grappleIds.has(p.id));
      remote.samples.push({ t: snap.serverTime, x: p.x, z: p.z, yaw: p.yaw });
      if (remote.samples.length > NET_SAMPLE_LIMIT) remote.samples.shift();
     }
    for (const id of [...this.remotePlayers.keys()]) if (!seen.has(id)) this.removeRemote(id);

    const self = snap.players.find((p) => p.id === this.netSelfId);
    if (self) this.syncNetSelf(self, snap);
    this.ui.setNetStatus(`联机 · ${snap.room.players}/${snap.room.max}`, "online");
  }

  private syncNetSelf(entry: NetPlayerSnapshot, snap: Garden3DSnapshot): void {
    const p = this.player;
    if (entry.state === "down") {
      if (this.state !== "down" || this.netBattle) {
        if (this.netBattle) this.endNetBattleLocal();
        this.state = "down";
        this.battle = null;
        this.netBattle = false;
        this.ui.setBattle(null);
        this.ui.setGrapple(null);
        this.ui.setInteractProgress(null, null);
        this.audio.chantStop();
        this.audio.setMusic("explore");
        this.firstPerson = false;
      }
      p.pos.set(entry.x, 0, entry.z);
      p.heading = entry.yaw;
      p.targetHeading = entry.yaw;
      p.hp = 0;
      this.downTimer = entry.downRemaining;
      this.ui.setDownOverlay(true, `${Math.max(0, Math.ceil(entry.downRemaining))} 秒后自己爬起来…`);
      return;
    }
    if (this.state === "down" && entry.state === "explore") {
      this.state = "explore";
      p.pos.set(entry.x, 0, entry.z);
      p.hp = GARDEN_RULES.maxHp;
      this.downTimer = 0;
      this.gazeLockUntil = this.time + 1.5;
      this.ui.setDownOverlay(false);
      this.ui.toast("你抖了抖毛，又是一条好猫。", "good", 2800);
    }
    if (entry.state === "battle" && entry.opponentId) {
      if (this.state !== "battle" || !this.netBattle || !this.battle || this.battle.npc.def.id !== entry.opponentId) {
        this.beginNetBattle(entry, snap);
      } else {
        this.syncNetBattle(entry, snap);
      }
      return;
    }
    // explore
    if (this.state === "battle" && this.netBattle) {
      this.endNetBattleLocal();
      this.state = "explore";
      this.player.hp = GARDEN_RULES.maxHp;
    }
    if (this.state === "explore") {
      const dx = entry.x - p.pos.x;
      const dz = entry.z - p.pos.z;
      // 本地移动是客户端预测的；服务器回显只用于极端失步（传送 / 重生）纠正，
      // 否则在有延迟的隧道里会把玩家不断往回拽，造成抖动。
      if (Math.hypot(dx, dz) > 8.0 && !p.busy && !p.flight) {
        p.pos.set(entry.x, 0, entry.z);
        p.heading = entry.yaw;
        p.targetHeading = entry.yaw;
      }
      p.hp = GARDEN_RULES.maxHp;
    }
  }

  private beginNetBattle(entry: NetPlayerSnapshot, snap: Garden3DSnapshot): void {
    const remote = entry.opponentId ? this.remotePlayers.get(entry.opponentId) : undefined;
    const enemyEntry = snap.players.find((q) => q.id === entry.opponentId);
    if (!remote || !enemyEntry) return;
    this.releaseGaze();
    const p = this.player;
    p.busy = null;
    p.flight = null;
    p.moving = false;
    p.pos.set(entry.x, 0, entry.z);
    p.heading = entry.yaw;
    p.targetHeading = entry.yaw;
    remote.pos.set(enemyEntry.x, 0, enemyEntry.z);
    remote.yaw = enemyEntry.yaw;
    remote.targetYaw = enemyEntry.yaw;
    this.cameraYaw = entry.yaw;
    this.cameraPitch = 0.24;
    this.manualLookUntil = 0;
    this.fHeld = false;
    this.fHoldTime = 0;
    this.netFDown = false;
    this.netTHold = false;
    this.netLocalEscape = 0;

    const pseudoDef: CatNpcDef = {
      ...NPC_CAT_DEFS[0],
      id: remote.id,
      name: remote.name,
      title: remote.title,
      home: [remote.tx, remote.tz]
    };
    const pseudo: NpcCat = {
      def: pseudoDef,
      model: remote.model,
      home: remote.pos.clone(),
      pos: remote.pos,
      yaw: remote.yaw,
      state: "battle",
      target: null,
      wanderPause: 0,
      gazeTimer: 0,
      cooldownUntil: 0,
      downTimer: 0,
      forcedPose: null,
      forcedUntil: 0,
      forcePos: null,
      eventReturn: false,
      idlePose: "idle",
      idlePoseUntil: 0,
      goal: null,
      goalTarget: null,
      goalEntry: null,
      goalTimer: 0,
      needs: { hunger: 80, water: 80, energy: 80 },
      emote: "",
      emoteUntil: 0,
      face: 20
    };
    const self = this.makeFighter(p.name, faceTitle(p.face), true, p.model);
    const enemy = this.makeFighter(remote.name, remote.title, false, remote.model);
    this.battle = {
      npc: pseudo,
      self,
      enemy,
      aiCooldown: 0,
      aiPlan: null,
      grapple: null,
      grappleCooldown: 0,
      escapeHolding: false,
      escapeHold: 0,
      enemyHeals: 0,
      finishing: null,
      finishTimer: 0
    };
    this.netBattle = true;
    this.state = "battle";
    this.ui.setPrompt(null);
    this.ui.setResidentHint(null);
    this.ui.setInteractProgress(null, null);
    this.ui.setDownOverlay(false);
    this.world.setHighlight(null);
    this.audio.chantStop();
    this.audio.fightStart();
    this.audio.setMusic("battle");
    this.vfx.clear();
    this.vfx.ring(p.pos, { color: "#9fe8ff", to: 2.4, life: 0.5 });
    this.vfx.ring(remote.pos, { color: "#ffb4c2", to: 2.4, life: 0.5 });
    this.camPunch = 0.9;
    this.ui.showCenterBanner("联机猫猫斗！", `${p.name} vs ${remote.name}`, "", 1500);
    this.syncNetBattle(entry, snap);
    this.pushHud();
  }

  private syncNetBattle(entry: NetPlayerSnapshot, snap: Garden3DSnapshot): void {
    const b = this.battle;
    if (!b) return;
    const enemyEntry = entry.opponentId ? snap.players.find((q) => q.id === entry.opponentId) : undefined;
    const remote = entry.opponentId ? this.remotePlayers.get(entry.opponentId) : undefined;
    if (!enemyEntry || !remote) return;
    const p = this.player;
    // 战斗站位由服务器决定，但不要每个快照都硬设一遍位置：
    // 网络抖动会让本地角色 / 远端猫来回瞬移，表现为频闪。只有明显失步时才纠正。
    if (Math.hypot(entry.x - p.pos.x, entry.z - p.pos.z) > 0.6) {
      p.pos.set(entry.x, 0, entry.z);
      p.heading = entry.yaw;
      p.targetHeading = entry.yaw;
    }
    remote.targetYaw = enemyEntry.yaw;
    b.npc.pos = remote.pos;
    b.npc.yaw = remote.yaw;
    const applyFighter = (fighter: Fighter, s: NetPlayerSnapshot): void => {
      fighter.hp = s.hp;
      fighter.morale = s.morale;
      fighter.stagger = s.stagger;
      fighter.counterReady = s.counterReady;
      fighter.cooldowns.q = s.cooldowns.q;
      fighter.cooldowns.c = s.cooldowns.c;
      fighter.cooldowns.g = s.cooldowns.g;
      fighter.cooldowns.x = s.cooldowns.x;
      fighter.action = s.action
        ? { type: s.action.type, t: s.action.t, duration: s.action.duration, windup: s.action.windup, resolved: false }
        : null;
    };
    applyFighter(b.self, entry);
    applyFighter(b.enemy, enemyEntry);
    const g = snap.battle?.grapple ?? null;
    if (g) {
      const selfIsA = snap.battle!.a === this.netSelfId;
      const selfClicks = selfIsA ? g.aClicks : g.bClicks;
      const enemyClicks = selfIsA ? g.bClicks : g.aClicks;
      const elapsed = Math.max(0, GARDEN_RULES.grapple.durationMs / 1000 - g.remaining);
      if (!b.grapple) {
        b.grapple = { t: elapsed, selfClicks, enemyClicks, lastSelfClick: -99, nextEnemyClick: Number.MAX_SAFE_INTEGER };
      } else {
        b.grapple.t = Math.max(b.grapple.t, elapsed);
        b.grapple.selfClicks = selfClicks;
        b.grapple.enemyClicks = enemyClicks;
      }
    } else if (b.grapple) {
      b.grapple = null;
    }
    const fin = snap.battle?.finishing ?? null;
    b.finishing = fin ? (fin.winnerId === this.netSelfId ? "win" : "lose") : null;
  }

  /** 联机战斗里的本地每帧逻辑：不裁决伤害，只做镜头 / 表情 / 逃跑读条显示。 */
  private updateNetBattle(dt: number): void {
    const b = this.battle;
    if (!b) return;
    const targetYaw = Math.atan2(b.npc.pos.x - this.player.pos.x, b.npc.pos.z - this.player.pos.z);
    this.player.heading = lerpAngle(this.player.heading, targetYaw, dt * 10);
    if (this.time >= this.manualLookUntil) {
      this.cameraYaw = lerpAngle(this.cameraYaw, targetYaw, dt * 5);
      this.cameraPitch += (0.24 - this.cameraPitch) * clamp(dt * 4, 0, 1);
    }
    this.updateLife(dt, 0.35);
    if (b.finishing) {
      this.ui.setGrapple(null);
      return;
    }
    if (this.netTHold && !b.grapple && b.self.stagger <= 0) {
      this.netLocalEscape += dt;
      this.ui.setInteractProgress("长按 T 脱离战斗…", clamp(this.netLocalEscape / (GARDEN_RULES.escapeHoldMs / 1000), 0, 1));
    } else {
      this.netLocalEscape = 0;
      this.ui.setInteractProgress(null, null);
    }
  }

  private endNetBattleLocal(): void {
    this.battle = null;
    this.netBattle = false;
    this.netFDown = false;
    this.netTHold = false;
    this.netLocalEscape = 0;
    this.ui.setBattle(null);
    this.ui.setGrapple(null);
    this.ui.setInteractProgress(null, null);
    this.audio.chantStop();
    this.audio.setMusic("explore");
    this.gazeLockUntil = this.time + 2.5;
    this.cameraPitch = 0.28;
    this.player.targetHeading = this.cameraYaw;
    this.fHeld = false;
    this.fHoldTime = 0;
  }

  private updateNetRemotes(dt: number): void {
    if (!this.online) return;
    const nowMs = performance.now();
    const nowSec = nowMs / 1000;
    // 自适应延迟：RTT 越大，插值缓冲越长，用来吸收公网隧道的抖动与批量到达。
    const rtt = this.netBridge?.getRttMs?.() ?? 240;
    const delayMs = clamp(150 + rtt * 0.8 + this.netJitter * 2.0, NET_INTERP_MIN_MS, NET_INTERP_MAX_MS);
    const serverNowMs = this.netLastServerTime + (nowMs - this.netLastRecvAt);
    const renderTime = serverNowMs - delayMs;
    for (const remote of this.remotePlayers.values()) {
      const samples = remote.samples;
      let x = remote.pos.x;
      let z = remote.pos.z;
      let yaw = remote.yaw;
      if (samples.length === 1) {
        x = samples[0].x;
        z = samples[0].z;
        yaw = samples[0].yaw;
      } else if (samples.length > 1) {
        let i = samples.length - 1;
        while (i > 0 && samples[i - 1].t > renderTime) i--;
        const a = samples[Math.max(0, i - 1)];
        const b = samples[i];
        if (renderTime <= samples[0].t) {
          x = samples[0].x;
          z = samples[0].z;
          yaw = samples[0].yaw;
        } else if (renderTime >= b.t) {
          // 缓存下溢时最多外推 120ms，避免角色卡住或瞬移。
          const span = Math.max(1, b.t - a.t);
          const extra = Math.min(renderTime - b.t, 120);
          const k = extra / span;
          x = b.x + (b.x - a.x) * k;
          z = b.z + (b.z - a.z) * k;
          yaw = b.yaw;
        } else {
          const k = clamp((renderTime - a.t) / Math.max(1, b.t - a.t), 0, 1);
          x = a.x + (b.x - a.x) * k;
          z = a.z + (b.z - a.z) * k;
          yaw = lerpAngle(a.yaw, b.yaw, k);
        }
      }
      // 低通速度：用位移判断是否在走，不依赖可能抖动的 moving 标志。
      const prevX = remote.pos.x;
      const prevZ = remote.pos.z;
      // 轻微低通：抹平插值 / 外推切换瞬间的微小跳变（约 50ms 时间常数）。
      const kPos = Math.min(1, dt * 20);
      remote.pos.x += (x - remote.pos.x) * kPos;
      remote.pos.z += (z - remote.pos.z) * kPos;
      const moved = Math.hypot(remote.pos.x - prevX, remote.pos.z - prevZ);
      const instSpeed = moved / Math.max(dt, 0.001);
      remote.smoothSpeed += (instSpeed - remote.smoothSpeed) * Math.min(1, dt * 6);
      remote.yaw = yaw;
      remote.pos.y = 0;
      remote.model.group.position.copy(remote.pos);
      remote.model.group.rotation.y = remote.yaw;
      let pose: CatPose = "idle";
      if (remote.state === "down") pose = "dead";
      else if (remote.state === "battle") {
        if (remote.grapple) pose = "grapple";
        else if (remote.stagger > 0) pose = "stagger";
        else if (remote.actionType === "q") pose = "q";
        else if (remote.actionType === "c") pose = "c";
        else if (remote.actionType === "g") pose = "g";
        else if (remote.actionType === "x") pose = "x";
        else if (remote.actionType === "attack") pose = remote.morale >= GARDEN_RULES.maxMorale ? "crit" : "attack";
        else if (remote.actionType === "heavy") pose = "heavy";
        else pose = "idle";
      } else {
        // 带滞回的速度阈值：避免在阈值附近来回切换 walk / idle 造成角色“频闪”。
        if (remote.smoothSpeed > (remote.appliedPose === "walk" ? 0.35 : 0.8)) pose = "walk";
      }
      this.applyRemotePose(remote, pose, nowSec);
      remote.model.update(dt);
    }
  }

  /** 远端姿势切换带迟滞：只有 walk / idle 需要防抖，战斗动作和倒地立即生效。 */
  private applyRemotePose(remote: RemotePlayer, pose: CatPose, nowSec: number): void {
    if (pose === remote.appliedPose) {
      remote.pendingPose = null;
      return;
    }
    const immediate = pose !== "walk" && pose !== "idle";
    if (immediate) {
      remote.model.setPose(pose);
      remote.appliedPose = pose;
      remote.pendingPose = null;
      return;
    }
    if (remote.pendingPose !== pose) {
      remote.pendingPose = pose;
      remote.pendingPoseSince = nowSec;
    }
    if (nowSec - remote.pendingPoseSince >= NET_POSE_HYSTERESIS) {
      remote.model.setPose(pose);
      remote.appliedPose = pose;
      remote.pendingPose = null;
    }
  }

  private netModelOf(id: string | undefined): CatModel | null {
    if (!id) return null;
    if (id === this.netSelfId) return this.player.model;
    return this.remotePlayers.get(id)?.model ?? null;
  }

  private netFloat(model: CatModel): THREE.Vector3 {
    const gp = model.group.position;
    return new THREE.Vector3(gp.x, gp.y + model.height + 0.28, gp.z);
  }

  private netBody(model: CatModel): THREE.Vector3 {
    return new THREE.Vector3(model.group.position.x, 0.85, model.group.position.z);
  }

  /** 服务器下发的战斗事件 → 本地演出 / 面子 / 战绩。 */
  handleNetEvent(ev: Garden3DEvent): void {
    if (!this.online) return;
    switch (ev.kind) {
      case "toast":
        if (ev.text) this.ui.toast(ev.text, ev.tone ?? "", 3200);
        break;
      case "cast_start": {
        const model = this.netModelOf(ev.actorId);
        if (!model || !ev.action) break;
        const head = this.netFloat(model);
        const pos = new THREE.Vector3(head.x, head.y - 0.1, head.z);
        if (ev.action === "q") {
          this.audio.laoWu();
          this.vfx.text("老吴～", pos, { color: "#ffd76b", outline: "#4a2a12", size: 0.3, life: 0.72, rise: 0.85 });
        } else if (ev.action === "c") {
          this.audio.neiGe();
          this.vfx.text("内个内个内个", pos, { color: "#d8beff", outline: "#33204f", size: 0.25, life: 0.85, rise: 0.7 });
        } else if (ev.action === "g") {
          this.audio.gum();
          this.vfx.text("嚼嚼嚼…", pos, { color: "#ffc3df", outline: "#4d2438", size: 0.26, life: 0.8, rise: 0.6 });
        } else if (ev.action === "x") {
          this.audio.hiss();
        } else {
          this.audio.swing();
        }
        break;
      }
      case "cast_done": {
        const model = this.netModelOf(ev.actorId);
        if (!model) break;
        const gain = ev.gain ?? 0;
        if (gain > 0) {
          this.vfx.text(`士气 +${gain}`, this.netFloat(model), {
            color: ev.actorId === this.netSelfId ? "#ffe05a" : "#ffb8c4",
            size: 0.28,
            life: 0.8,
            rise: 0.8
          });
          this.audio.combo(gain);
        }
        break;
      }
      case "heal": {
        const model = this.netModelOf(ev.actorId);
        if (!model) break;
        const head = this.netFloat(model);
        this.vfx.bubbles(
          new THREE.Vector3(head.x, head.y - 0.25, head.z),
          ev.actorId === this.netSelfId ? ["#ffd3e8", "#ffffff", "#b9f5c4"] : undefined
        );
        this.audio.bubblePop();
        if ((ev.amount ?? 0) > 0) this.vfx.text(`+${ev.amount} 战意`, head, { color: "#9df59a", size: 0.3, life: 0.9 });
        if (ev.actorId === this.netSelfId) this.audio.heal();
        break;
      }
      case "hit": {
        const defender = this.netModelOf(ev.targetId);
        const attacker = this.netModelOf(ev.actorId);
        if (!defender) break;
        const selfIsDefender = ev.targetId === this.netSelfId;
        const damage = ev.damage ?? 0;
        const crit = Boolean(ev.crit);
        const heavy = Boolean(ev.heavy);
        const hitPos = this.netFloat(defender);
        const bodyPos = this.netBody(defender);
        defender.flash();
        this.vfx.text(`-${damage}`, new THREE.Vector3(hitPos.x, hitPos.y - 0.05, hitPos.z), {
          color: crit ? "#ffe05a" : heavy ? "#ffd08a" : "#ffffff",
          outline: crit ? "#8c2a10" : "#231a12",
          size: crit ? 0.8 : heavy ? 0.58 : 0.48,
          life: crit ? 1.1 : 0.85,
          rise: crit ? 1.5 : 1.05
        });
        if (crit) {
          this.vfx.text("暴击！", new THREE.Vector3(hitPos.x - 0.1, hitPos.y + 0.55, hitPos.z), {
            color: "#ff5a3c",
            outline: "#fff2c4",
            size: 0.42,
            life: 1.05,
            rise: 1.1
          });
        }
        const ax = attacker?.group.position.x ?? 0;
        const az = attacker?.group.position.z ?? 0;
        const dgx = defender.group.position.x;
        const dgz = defender.group.position.z;
        this.vfx.slash(bodyPos, Math.atan2(dgx - ax, dgz - az), crit ? "#ffd24a" : "#fff6dc");
        this.vfx.burst(bodyPos, {
          colors: crit
            ? ["#ffe05a", "#ff9a52", "#ffffff", "#ff5a3c"]
            : heavy
              ? ["#ffe6a8", "#ffb35c", "#ffffff"]
              : ["#fff6dc", "#ffd98c", "#ffffff"],
          count: crit ? 26 : heavy ? 16 : 11,
          speed: crit ? 5 : heavy ? 3.8 : 3,
          life: crit ? 0.65 : 0.45,
          size: crit ? 0.09 : 0.07,
          up: crit ? 1.8 : 1.2
        });
        this.vfx.ring(defender.group.position, { color: crit ? "#ffd24a" : "#fff0c4", to: crit ? 2.6 : 1.7, life: 0.36 });
        this.hitStop = Math.max(this.hitStop, crit ? 0.11 : heavy ? 0.06 : 0.025);
        this.camPunch = Math.max(this.camPunch, crit ? 1 : heavy ? 0.65 : 0.35);
        if (crit) this.audio.crit();
        else this.audio.whack(heavy);
        if (selfIsDefender) {
          this.shake = Math.max(this.shake, crit ? 0.45 : 0.32);
          this.ui.flash("#ff7b66", crit ? 0.45 : 0.34, 240);
          if (crit) this.ui.showCenterBanner("挨了暴击！", `-${damage}`, "danger", 850);
        } else {
          this.shake = Math.max(this.shake, crit ? 0.35 : 0.2);
          this.ui.flash("#ffe9b0", crit ? 0.3 : 0.18, 170);
        }
        break;
      }
      case "haha": {
        const defender = this.netModelOf(ev.actorId);
        const attacker = this.netModelOf(ev.targetId);
        if (!defender) break;
        defender.flash();
        attacker?.flash();
        const selfIsDefender = ev.actorId === this.netSelfId;
        const dPos = this.netFloat(defender);
        const aPos = attacker ? this.netFloat(attacker) : dPos.clone();
        this.vfx.text("哈气！", new THREE.Vector3(dPos.x, dPos.y - 0.2, dPos.z), {
          color: "#aef0ff",
          outline: "#123243",
          size: 0.42,
          life: 0.85
        });
        this.vfx.ring(defender.group.position, { color: "#aef0ff", to: 2.1, life: 0.42 });
        this.vfx.burst(new THREE.Vector3(dPos.x, dPos.y - 0.5, dPos.z), {
          colors: ["#d9f7ff", "#ffffff", "#a9e2ff"],
          count: 10,
          speed: 2.2,
          life: 0.4,
          size: 0.05
        });
        this.vfx.text("防住了！", new THREE.Vector3(aPos.x, aPos.y, aPos.z), { color: "#ffe05a", size: 0.32, life: 0.95 });
        this.camPunch = Math.max(this.camPunch, selfIsDefender ? 0.75 : 0.4);
        this.hitStop = Math.max(this.hitStop, 0.045);
        if (selfIsDefender) {
          this.stats.hahaCount += 1;
          this.addFace(GARDEN_RULES.face.hahakiSuccess, true);
          this.syncProfile();
          this.ui.toast("哈气成功！打断施法，免费还他一巴掌。", "good", 2800);
        } else if (ev.targetId === this.netSelfId) {
          this.ui.toast("对方哈气防住了，你的动作被噎了回去。", "bad", 2800);
        }
        this.audio.counter();
        this.ui.flash(selfIsDefender ? "#c7f2ff" : "#ffd6aa", 0.34, 240);
        break;
      }
      case "grapple_start": {
        const a = this.netModelOf(ev.actorId);
        const b = this.netModelOf(ev.targetId);
        this.audio.meow(true);
        if (a && b) {
          const mid = new THREE.Vector3(
            (a.group.position.x + b.group.position.x) / 2,
            1.5,
            (a.group.position.z + b.group.position.z) / 2
          );
          this.vfx.ring(mid, { color: "#ffd86b", to: 2.3, life: 0.45 });
          this.vfx.text("缠斗！", mid, { color: "#ffd54a", outline: "#5b2312", size: 0.4, life: 0.9 });
        }
        this.camPunch = Math.max(this.camPunch, 0.5);
        break;
      }
      case "grapple_end": {
        if (ev.tie) {
          const model = this.netModelOf(this.netSelfId);
          if (model) {
            this.vfx.text(
              "平局！",
              new THREE.Vector3(model.group.position.x, 1.4, model.group.position.z),
              { color: "#ffffff", size: 0.38, life: 0.9 }
            );
          }
          this.camPunch = Math.max(this.camPunch, 0.4);
          this.audio.meow();
          this.ui.toast("缠斗平局，双方弹开。", "", 2400);
          break;
        }
        const winner = this.netModelOf(ev.winnerId);
        const loser = this.netModelOf(ev.loserId);
        if (!winner || !loser) break;
        const hitPos = this.netFloat(loser);
        const damage = ev.damage ?? 0;
        this.vfx.text(`-${damage}`, new THREE.Vector3(hitPos.x, hitPos.y, hitPos.z), {
          color: "#ffe05a",
          size: 0.62,
          life: 1.0,
          rise: 1.3
        });
        this.vfx.text("甩飞！", new THREE.Vector3(hitPos.x, hitPos.y + 0.5, hitPos.z), {
          color: "#ff8a4a",
          outline: "#fff2c4",
          size: 0.44,
          life: 1.0
        });
        this.vfx.burst(new THREE.Vector3(hitPos.x, hitPos.y - 0.5, hitPos.z), {
          colors: ["#ffe05a", "#ffb35c", "#ffffff"],
          count: 22,
          speed: 4.6,
          life: 0.6,
          size: 0.085
        });
        this.vfx.ring(loser.group.position, { color: "#ffd24a", to: 2.8, life: 0.45 });
        this.hitStop = Math.max(this.hitStop, 0.1);
        this.camPunch = 1;
        this.audio.whack(true);
        if (ev.winnerId === this.netSelfId) {
          this.stats.grappleWins += 1;
          this.addFace(GARDEN_RULES.grapple.winnerFace, true);
          this.syncProfile();
          this.audio.faceUp();
          this.ui.flash("#ffe6a4", 0.3, 200);
          this.ui.showCenterBanner("甩飞！", `${damage} 伤害 · 士气 +18 · 面子 +2`, "", 1200);
          this.ui.toast("缠斗获胜，把对面甩出去了！", "good", 2800);
        } else if (ev.loserId === this.netSelfId) {
          this.addFace(-1, true);
          this.syncProfile();
          this.audio.faceDown();
          this.shake = Math.max(this.shake, 0.4);
          this.ui.flash("#ff7b66", 0.42, 260);
          this.ui.toast("缠斗输了，被甩了出去！", "bad", 2800);
        }
        break;
      }
      case "finish_start": {
        const winner = this.netModelOf(ev.winnerId);
        const loser = this.netModelOf(ev.loserId);
        if (!loser) break;
        this.hitStop = Math.max(this.hitStop, 0.16);
        this.camPunch = 1.25;
        this.shake = Math.max(this.shake, 0.5);
        const loserHead = this.netFloat(loser);
        this.vfx.ring(loser.group.position, { color: "#ffd24a", to: 3.2, life: 0.55 });
        this.vfx.text("KO！", new THREE.Vector3(loserHead.x, loserHead.y + 0.3, loserHead.z), {
          color: "#ff5a3c",
          outline: "#fff2c4",
          size: 0.8,
          life: 1.25,
          rise: 0.9
        });
        this.vfx.burst(loserHead, {
          colors: ["#ffe05a", "#ffb35c", "#ffffff"],
          count: 26,
          speed: 5.2,
          life: 0.7,
          size: 0.095,
          up: 1.8
        });
        if (ev.winnerId === this.netSelfId && winner) {
          this.vfx.confetti(new THREE.Vector3(winner.group.position.x, 1.6, winner.group.position.z));
        }
        this.audio.crit();
        break;
      }
      case "battle_end": {
        this.applyNetBattleEnd(ev);
        break;
      }
      default:
        break;
    }
  }

  private applyNetBattleEnd(ev: Garden3DEvent): void {
    const selfId = this.netSelfId;
    if (ev.winnerId !== selfId && ev.loserId !== selfId) return;
    const outcome = ev.outcome === "escape" ? "escape" : "win";
    if (this.netBattle) this.endNetBattleLocal();

    if (ev.winnerId === selfId) {
      this.state = "explore";
      this.player.hp = GARDEN_RULES.maxHp;
      this.ui.setDownOverlay(false);
      if (outcome === "win") {
        this.stats.wins += 1;
        this.stats.streak += 1;
        if (this.stats.streak > this.stats.bestStreak) this.stats.bestStreak = this.stats.streak;
        this.addFace(GARDEN_RULES.face.win, true);
        this.player.life.mood = clamp(this.player.life.mood + 8, 0, 100);
        this.player.life.energy = clamp(this.player.life.energy - 4, 0, 100);
        this.audio.win();
        this.audio.cheer();
        this.vfx.confetti(new THREE.Vector3(this.player.pos.x, 1.6, this.player.pos.z));
        this.ui.showCenterBanner("拿下！", "面子 +5", "", 1500);
        this.ui.toast("你拿下了联机猫猫斗！面子 +5。", "good", 3200);
      } else {
        this.vfx.text(
          "对面溜了！",
          new THREE.Vector3(this.player.pos.x, 2.1, this.player.pos.z),
          { color: "#ffe9b0", size: 0.36, life: 1.2 }
        );
        this.ui.toast("对手长按 T 逃跑了，你拿下这场！", "good", 2800);
        this.audio.cheer();
      }
      this.syncProfile();
      return;
    }

    if (ev.loserId === selfId) {
      if (outcome === "escape") {
        this.state = "explore";
        this.player.hp = GARDEN_RULES.maxHp;
        this.stats.escapes += 1;
        this.stats.streak = 0;
        this.addFace(GARDEN_RULES.face.escape, true);
        this.player.life.mood = clamp(this.player.life.mood - 4, 0, 100);
        this.syncProfile();
        this.vfx.dust(new THREE.Vector3(this.player.pos.x, 0.3, this.player.pos.z), 12);
        this.vfx.text("溜了溜了", new THREE.Vector3(this.player.pos.x, 2.0, this.player.pos.z), {
          color: "#e8f4ff",
          size: 0.36,
          life: 1.1
        });
        this.audio.faceDown();
        this.ui.showCenterBanner("溜了溜了", "面子 -3", "", 1200);
        this.ui.toast("你成功脱离战斗，面子 -3。", "bad", 3000);
      } else {
        this.state = "down";
        this.downTimer = 2.8;
        this.lastDownTick = -1;
        this.firstPerson = false;
        this.player.hp = 0;
        this.player.life.mood = clamp(this.player.life.mood - 12, 0, 100);
        this.player.life.energy = clamp(this.player.life.energy - 10, 0, 100);
        this.stats.losses += 1;
        this.stats.streak = 0;
        this.addFace(GARDEN_RULES.face.lose, true);
        this.syncProfile();
        this.vfx.dust(new THREE.Vector3(this.player.pos.x, 0.3, this.player.pos.z), 14);
        this.audio.lose();
        this.audio.faceDown();
        this.ui.setDownOverlay(true, "3 秒后自己爬起来…");
        this.ui.toast("你被拍飞了…面子 -3。", "bad", 3200);
      }
    }
  }

  // ------------------------------------------------------------ 调试 / E2E 钩子

  debugPlacePlayer(x: number, z: number, cameraYaw = this.cameraYaw): void {
    this.player.pos.set(x, 0, z);
    this.player.heading = cameraYaw;
    this.player.targetHeading = cameraYaw;
    this.cameraYaw = cameraYaw;
    this.player.flight = null;
    this.player.busy = null;
    this.releaseGaze();
  }

  debugPlaceNearNpc(id: string, distance = 2.8): boolean {
    const npc = this.npcs.find((item) => item.def.id === id);
    if (!npc) return false;
    for (let i = 0; i < 24; i++) {
      const angle = Math.random() * Math.PI * 2;
      const x = npc.pos.x + Math.sin(angle) * distance;
      const z = npc.pos.z + Math.cos(angle) * distance;
      if (Math.abs(x) > this.world.bounds - 2 || Math.abs(z) > this.world.bounds - 2) continue;
      if (this.world.isBlocked(x, z, 0.4)) continue;
      const yaw = Math.atan2(npc.pos.x - x, npc.pos.z - z);
      this.debugPlacePlayer(x, z, yaw);
      return true;
    }
    return false;
  }

  debugStartBattle(id: string): boolean {
    if (this.state !== "explore") return false;
    const npc = this.npcs.find((item) => item.def.id === id);
    if (!npc || npc.state === "down" || npc.state === "battle") return false;
    this.cancelDuelFor(npc);
    this.gazeLockUntil = 0;
    npc.cooldownUntil = 0;
    npc.forcedUntil = 0;
    npc.forcedPose = null;
    npc.forcePos = null;
    npc.eventReturn = false;
    npc.goal = null;
    npc.goalEntry = null;
    npc.goalTarget = null;
    npc.goalTimer = 0;
    npc.state = "wander";
    this.beginBattle(npc);
    return this.battle !== null;
  }

  /** 调试/验收：强制两只 NPC 猫开一场猫猫斗（会跳过随机等待与距离条件）。 */
  debugStartNpcDuel(idA: string, idB: string): boolean {
    if (this.state !== "explore") return false;
    const a = this.npcs.find((item) => item.def.id === idA);
    const b = this.npcs.find((item) => item.def.id === idB);
    if (!a || !b || a === b) return false;
    if (a.state === "down" || b.state === "down") return false;
    this.cancelDuelFor(a);
    this.cancelDuelFor(b);
    if (this.gazeNpc === a || this.gazeNpc === b) this.releaseGaze();
    if (a.state !== "wander") {
      a.forcedUntil = 0;
      a.forcedPose = null;
      a.forcePos = null;
      a.eventReturn = false;
      a.state = "wander";
    }
    if (b.state !== "wander") {
      b.forcedUntil = 0;
      b.forcedPose = null;
      b.forcePos = null;
      b.eventReturn = false;
      b.state = "wander";
    }
    a.goal = null;
    b.goal = null;
    a.goalTimer = 0;
    b.goalTimer = 0;
    a.cooldownUntil = 0;
    b.cooldownUntil = 0;
    return this.startNpcDuel(a, b);
  }

  debugGetProfile(): GardenProfile {
    return { face: this.player.face, stats: { ...this.stats } };
  }

  debugAddFace(delta: number): void {
    this.addFace(delta, true);
  }

  /** 调试 / 联机验收：远端玩家与联机战斗的只读摘要。 */
  debugGetNetState(): {
    online: boolean;
    selfId: string;
    netBattle: boolean;
    remotes: { id: string; name: string; x: number; z: number; state: string; yaw: number }[];
    selfNet: NetPlayerSnapshot | null;
  } {
    const snap = this.netSnapshot;
    return {
      online: this.online,
      selfId: this.netSelfId,
      netBattle: this.netBattle,
      remotes: [...this.remotePlayers.values()].map((r) => ({
        id: r.id,
        name: r.name,
        x: r.pos.x,
        z: r.pos.z,
        state: r.state,
        yaw: r.yaw
      })),
      selfNet: snap?.players.find((p) => p.id === this.netSelfId) ?? null
    };
  }

  debugSetLife(partial: Partial<PlayerLife>): void {
    Object.assign(this.player.life, partial);
    for (const key of Object.keys(this.player.life) as (keyof PlayerLife)[]) {
      this.player.life[key] = clamp(this.player.life[key], 0, 100);
    }
    this.pushHud();
  }

  debugSetFighter(side: "self" | "enemy", patch: { hp?: number; morale?: number }): void {
    if (!this.battle) return;
    const fighter = side === "self" ? this.battle.self : this.battle.enemy;
    if (patch.hp !== undefined) fighter.hp = clamp(patch.hp, 0, GARDEN_RULES.maxHp);
    if (patch.morale !== undefined) fighter.morale = clamp(patch.morale, 0, GARDEN_RULES.maxMorale);
    this.pushHud();
  }

  debugSetEnemyPassive(passive: boolean): void {
    const b = this.battle;
    if (!b) return;
    if (passive) {
      b.aiCooldown = 999;
      b.aiPlan = null;
      b.enemy.action = null;
      b.enemy.stagger = 0;
      b.enemy.cooldowns.q = 999;
      b.enemy.cooldowns.c = 999;
      b.enemy.cooldowns.g = 999;
      b.enemy.cooldowns.x = 999;
    } else {
      b.aiCooldown = 0.6;
      b.enemy.cooldowns.q = 0;
      b.enemy.cooldowns.c = 0;
      b.enemy.cooldowns.g = 0;
      b.enemy.cooldowns.x = 0;
    }
    this.pushHud();
  }

  debugEnemyStartCast(type: "q" | "c" | "g"): boolean {
    const b = this.battle;
    if (!b) return false;
    const enemy = b.enemy;
    enemy.action = null;
    enemy.stagger = 0;
    enemy.cooldowns[type] = 0;
    if (type === "g") b.enemyHeals = 0;
    b.aiPlan = null;
    b.aiCooldown = 99;
    return this.enemyStartCast(type);
  }

  debugEnemyStartAttack(): boolean {
    const b = this.battle;
    if (!b) return false;
    const enemy = b.enemy;
    enemy.action = null;
    enemy.stagger = 0;
    enemy.counterReady = 0;
    b.aiPlan = null;
    b.aiCooldown = 99;
    const started = this.enemyStartAttack();
    // enemyStartAttack() 会把冷却改成正常值；调试接口约定调用后保持“被动”，这里恢复成不再自动出爪。
    b.aiCooldown = 99;
    return started;
  }

  debugTriggerEvent(id?: string): boolean {
    return this.triggerEvent(id);
  }

  debugGetEventIds(): string[] {
    return this.eventDefs.map((def) => def.id);
  }
}
