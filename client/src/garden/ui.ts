import {
  ACCESSORY_OPTIONS,
  AI_DIFFICULTY_OPTIONS,
  AI_TUNING,
  DEFAULT_APPEARANCE,
  EAR_OPTIONS,
  EYE_COLORS,
  FUR_COLORS,
  PATTERN_OPTIONS,
  SIZE_OPTIONS,
  TAIL_OPTIONS,
  type AiDifficulty,
  type Appearance,
  type PatternId,
  type AccessoryId,
  type TailId,
  type EarId
} from "./content";
import { GARDEN_TITLES, type GardenProfile } from "./profile";

export interface LifeSnapshot {
  hunger: number;
  water: number;
  energy: number;
  mood: number;
  needLitter: number;
}

export interface BattleHudView {
  self: {
    name: string;
    tag: string;
    hp: number;
    maxHp: number;
    morale: number;
    damage: number;
    critReady: boolean;
    counterReady: boolean;
    status: string;
  };
  enemy: {
    name: string;
    tag: string;
    hp: number;
    maxHp: number;
    morale: number;
    damage: number;
    critReady: boolean;
    status: string;
  };
  face: number;
}

export interface HotkeyView {
  inBattle: boolean;
  fLabel: string;
  critReady: boolean;
  counterReady: boolean;
  grappleActive: boolean;
  defending: boolean;
  cooling: { q: boolean; c: boolean; g: boolean; x: boolean };
  /** 冷却剩余比例 0–1（1 = 刚按下，0 = 可用），用于圆形扫光。 */
  cooldownRatio?: { q: number; c: number; g: number; x: number };
}

export interface HotkeyButton {
  el: HTMLButtonElement;
  action: string;
}

export interface GrappleView {
  self: number;
  enemy: number;
  remaining: number;
}

const SAVE_KEY = "catfight-garden-appearance-v1";
const DIFFICULTY_KEY = "catfight-garden-difficulty-v1";
const RANDOM_NAMES = ["小橘", "年糕", "阿福", "土豆", "旺仔", "麻薯", "花卷", "豆包", "板栗", "糯米"];

function safeLoadDifficulty(): AiDifficulty {
  try {
    const raw = window.localStorage.getItem(DIFFICULTY_KEY);
    if (raw === "easy" || raw === "normal" || raw === "hard") return raw;
  } catch {
    // ignore
  }
  return "normal";
}

function $(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing #${id} in garden.html`);
  return el;
}

function asButton(id: string): HTMLButtonElement {
  return $(id) as HTMLButtonElement;
}

function safeLoadAppearance(): Appearance {
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return { ...DEFAULT_APPEARANCE };
    const parsed = JSON.parse(raw) as Partial<Appearance>;
    const patterns: PatternId[] = ["tabby", "cow", "calico", "solid"];
    const accessories: AccessoryId[] = ["none", "collar", "strawhat", "sunglasses", "backpack", "scarf"];
    const tails: TailId[] = ["long", "short"];
    const ears: EarId[] = ["normal", "tall"];
    return {
      name: typeof parsed.name === "string" && parsed.name.trim() ? parsed.name.slice(0, 8) : DEFAULT_APPEARANCE.name,
      fur: FUR_COLORS.some((c) => c.value === parsed.fur) ? (parsed.fur as string) : DEFAULT_APPEARANCE.fur,
      pattern: patterns.includes(parsed.pattern as PatternId) ? (parsed.pattern as PatternId) : DEFAULT_APPEARANCE.pattern,
      eye: EYE_COLORS.some((c) => c.value === parsed.eye) ? (parsed.eye as string) : DEFAULT_APPEARANCE.eye,
      accessory: accessories.includes(parsed.accessory as AccessoryId)
        ? (parsed.accessory as AccessoryId)
        : DEFAULT_APPEARANCE.accessory,
      size: [0.9, 1, 1.1].includes(parsed.size as number) ? (parsed.size as number) : DEFAULT_APPEARANCE.size,
      tail: tails.includes(parsed.tail as TailId) ? (parsed.tail as TailId) : DEFAULT_APPEARANCE.tail,
      ears: ears.includes(parsed.ears as EarId) ? (parsed.ears as EarId) : DEFAULT_APPEARANCE.ears
    };
  } catch {
    return { ...DEFAULT_APPEARANCE };
  }
}

/**
 * DOM HUD + 开始 / 捏脸界面。
 * 它不碰 Three.js；所有游戏状态由 Game/Main 传入，方便 P1 独立替换 UI 皮肤。
 */
export class Hud {
  onStart?: () => void;
  onActionDown?: (action: string) => void;
  onActionUp?: (action: string) => void;
  onAppearanceChange?: (appearance: Appearance) => void;
  onToggleView?: () => void;
  onToggleMute?: () => boolean;
  onTouchInteract?: () => void;
  onUiClick?: () => void;
  onRandomEvent?: () => void;
  onResetProfile?: () => void;
  /** 点「联机猫猫斗」时触发；未设置则回退到单机开始。 */
  onStartOnline?: () => void;
  /** 输入房间码点「加入房间」时触发；传入清洗后的房间码。 */
  onJoinRoom?: (code: string) => void;
  onDifficultyChange?: (difficulty: AiDifficulty) => void;
  /** 切换「语音」开关（老吴 / 内个 / 居民 / 广播），返回切换后的状态。 */
  onToggleVoice?: () => boolean;

  readonly appearance: Appearance;
  difficulty: AiDifficulty;
  readonly hotkeyButtons: HotkeyButton[] = [];

  private readonly startScreen: HTMLElement;
  private readonly hud: HTMLElement;
  private readonly hotkeys: HTMLElement;
  private readonly battleHud: HTMLElement;
  private readonly grappleUi: HTMLElement;
  private readonly eventBanner: HTMLElement;
  private readonly centerBanner: HTMLElement;
  private readonly promptEl: HTMLElement;
  private readonly residentHintEl: HTMLElement;
  private readonly interactProgress: HTMLElement;
  private readonly toasts: HTMLElement;
  private readonly helpOverlay: HTMLElement;
  private readonly pointerHint: HTMLElement;
  private readonly downOverlay: HTMLElement;
  private readonly flashEl: HTMLElement;
  private readonly nameplates: HTMLElement;
  private readonly nameInput: HTMLInputElement;
  private readonly optionsHost: HTMLElement;
  private readonly startBtn: HTMLButtonElement;
  private readonly startProfile: HTMLElement;
  private readonly careerStats: HTMLElement;
  private readonly careerTitles: HTMLElement;
  private readonly lowHpVignette: HTMLElement;
  private readonly mobileMenu: HTMLElement;
  private readonly difficultyHost: HTMLElement;
  private readonly difficultyHint: HTMLElement;
  private readonly startOnlineBtn: HTMLButtonElement;
  private readonly netBadge: HTMLElement;
  private readonly roomCodeInput: HTMLInputElement;
  private readonly joinRoomBtn: HTMLButtonElement;
  private readonly roomCodeEl: HTMLElement;
  private readonly roomCodeText: HTMLElement;
  private readonly roomCodeCopyBtn: HTMLButtonElement;
  private roomCode = "";

  private eventTimer = 0;
  private centerTimer = 0;
  private flashTimer = 0;
  private helpOpen = false;
  private readonly nameplateEls = new Map<
    string,
    { el: HTMLElement; sub: HTMLElement; meter: HTMLElement | null; fill: HTMLElement | null }
  >();

  constructor() {
    this.appearance = safeLoadAppearance();
    this.difficulty = safeLoadDifficulty();
    this.startScreen = $("start-screen");
    this.hud = $("hud");
    this.hotkeys = $("hotkeys");
    this.battleHud = $("battle-hud");
    this.grappleUi = $("grapple-ui");
    this.eventBanner = $("event-banner");
    this.centerBanner = $("center-banner");
    this.promptEl = $("prompt");
    this.residentHintEl = $("resident-hint");
    this.interactProgress = $("interact-progress");
    this.toasts = $("toasts");
    this.helpOverlay = $("help-overlay");
    this.pointerHint = $("pointer-hint");
    this.downOverlay = $("down-overlay");
    this.flashEl = $("fight-shake");
    this.nameplates = $("nameplates");
    this.nameInput = $("cat-name") as HTMLInputElement;
    this.optionsHost = $("customize-options");
    this.startBtn = asButton("start-btn");
    this.startProfile = $("start-profile");
    this.careerStats = $("career-stats");
    this.careerTitles = $("career-titles");
    this.lowHpVignette = $("low-hp-vignette");
    this.mobileMenu = $("mobile-menu");
    this.difficultyHost = $("difficulty-options");
    this.difficultyHint = $("difficulty-hint");
    this.startOnlineBtn = asButton("start-online-btn");
    this.netBadge = $("net-badge");
    this.roomCodeInput = $("room-code-input") as HTMLInputElement;
    this.joinRoomBtn = asButton("join-room-btn");
    this.roomCodeEl = $("room-code");
    this.roomCodeText = $("room-code-text");
    this.roomCodeCopyBtn = asButton("room-code-copy");

    this.nameInput.value = this.appearance.name;
    this.buildCustomizeOptions();
    this.buildDifficultyOptions();
    this.bindStaticUi();
  }

  getAppearance(): Appearance {
    return { ...this.appearance };
  }

  getDifficulty(): AiDifficulty {
    return this.difficulty;
  }

  private buildDifficultyOptions(): void {
    this.difficultyHost.innerHTML = "";
    for (const option of AI_DIFFICULTY_OPTIONS) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "chip difficulty-chip";
      button.textContent = option.label;
      button.dataset.difficulty = option.value;
      button.title = AI_TUNING[option.value].hint;
      if (this.difficulty === option.value) button.classList.add("is-active");
      button.addEventListener("click", () => {
        this.onUiClick?.();
        this.setDifficulty(option.value, true);
      });
      this.difficultyHost.append(button);
    }
    this.refreshDifficultyHint();
  }

  private refreshDifficultyHint(): void {
    this.difficultyHint.textContent = AI_TUNING[this.difficulty].hint;
  }

  setDifficulty(value: AiDifficulty, notify = false): void {
    this.difficulty = value;
    for (const chip of Array.from(this.difficultyHost.querySelectorAll<HTMLElement>("[data-difficulty]"))) {
      chip.classList.toggle("is-active", chip.dataset.difficulty === value);
    }
    this.refreshDifficultyHint();
    try {
      window.localStorage.setItem(DIFFICULTY_KEY, value);
    } catch {
      // ignore
    }
    if (notify) this.onDifficultyChange?.(value);
  }

  // ------------------------------------------------------------ 开始画面 / 捏脸

  private buildCustomizeOptions(): void {
    this.optionsHost.innerHTML = "";
    this.optionsHost.append(
      this.makeColorRow("毛色", "fur", FUR_COLORS),
      this.makeColorRow("眼睛", "eye", EYE_COLORS),
      this.makeChoiceRow("花纹", "pattern", PATTERN_OPTIONS),
      this.makeChoiceRow("配饰", "accessory", ACCESSORY_OPTIONS),
      this.makeChoiceRow("体型", "size", SIZE_OPTIONS),
      this.makeChoiceRow("尾巴", "tail", TAIL_OPTIONS),
      this.makeChoiceRow("耳朵", "ears", EAR_OPTIONS)
    );
  }

  private makeColorRow(label: string, key: "fur" | "eye", colors: { value: string; label: string }[]): HTMLElement {
    const row = document.createElement("div");
    row.className = "opt-row";
    const labelEl = document.createElement("span");
    labelEl.className = "opt-label";
    labelEl.textContent = label;
    const chips = document.createElement("div");
    chips.className = "opt-chips";
    for (const color of colors) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "swatch";
      button.style.background = color.value;
      button.title = color.label;
      button.setAttribute("aria-label", color.label);
      button.dataset.optionKey = key;
      button.dataset.value = color.value;
      if (this.appearance[key] === color.value) button.classList.add("is-active");
      button.addEventListener("click", () => {
        this.appearance[key] = color.value;
        this.onUiClick?.();
        this.refreshOptionSelection();
        this.onAppearanceChange?.(this.getAppearance());
      });
      chips.append(button);
    }
    row.append(labelEl, chips);
    return row;
  }

  private makeChoiceRow<T extends string | number>(
    label: string,
    key: "pattern" | "accessory" | "size" | "tail" | "ears",
    options: { value: T; label: string }[]
  ): HTMLElement {
    const row = document.createElement("div");
    row.className = "opt-row";
    const labelEl = document.createElement("span");
    labelEl.className = "opt-label";
    labelEl.textContent = label;
    const chips = document.createElement("div");
    chips.className = "opt-chips";
    for (const option of options) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "chip";
      button.textContent = option.label;
      button.dataset.optionKey = key;
      button.dataset.value = String(option.value);
      if (String(this.appearance[key]) === String(option.value)) button.classList.add("is-active");
      button.addEventListener("click", () => {
        (this.appearance as unknown as Record<string, string | number>)[key] = option.value;
        this.onUiClick?.();
        this.refreshOptionSelection();
        this.onAppearanceChange?.(this.getAppearance());
      });
      chips.append(button);
    }
    row.append(labelEl, chips);
    return row;
  }

  private refreshOptionSelection(): void {
    for (const el of this.optionsHost.querySelectorAll<HTMLElement>("[data-option-key]")) {
      const key = el.dataset.optionKey as keyof Appearance | undefined;
      const value = el.dataset.value;
      if (!key || value === undefined) continue;
      const active = String(this.appearance[key]) === value;
      el.classList.toggle("is-active", active);
    }
  }

  private randomizeAppearance(): void {
    const pick = <T,>(list: T[]): T => list[Math.floor(Math.random() * list.length)];
    this.appearance.fur = pick(FUR_COLORS).value;
    this.appearance.eye = pick(EYE_COLORS).value;
    this.appearance.pattern = pick(PATTERN_OPTIONS).value;
    this.appearance.accessory = pick(ACCESSORY_OPTIONS).value;
    this.appearance.size = pick(SIZE_OPTIONS).value;
    this.appearance.tail = pick(TAIL_OPTIONS).value;
    this.appearance.ears = pick(EAR_OPTIONS).value;
    this.appearance.name = pick(RANDOM_NAMES);
    this.nameInput.value = this.appearance.name;
    this.refreshOptionSelection();
    this.onAppearanceChange?.(this.getAppearance());
  }

  private startFromUi(mode: "single" | "create" | "join" = "single", code = ""): void {
    const name = this.nameInput.value.trim().slice(0, 8) || "小橘";
    this.appearance.name = name;
    this.nameInput.value = name;
    try {
      window.localStorage.setItem(SAVE_KEY, JSON.stringify(this.appearance));
    } catch {
      // 本地存档不可用时不影响本局。
    }
    this.startBtn.disabled = true;
    this.startOnlineBtn.disabled = true;
    this.joinRoomBtn.disabled = true;
    if (mode === "join" && this.onJoinRoom) this.onJoinRoom(code);
    else if (mode === "create" && this.onStartOnline) this.onStartOnline();
    else this.onStart?.();
  }

  hideStartScreen(): void {
    this.startScreen.classList.add("hidden");
    this.hud.classList.remove("hidden");
  }

  // ------------------------------------------------------------ 绑定

  private bindStaticUi(): void {
    this.nameInput.addEventListener("input", () => {
      this.appearance.name = this.nameInput.value.slice(0, 8);
      this.onAppearanceChange?.(this.getAppearance());
    });
    asButton("randomize-btn").addEventListener("click", () => {
      this.onUiClick?.();
      this.randomizeAppearance();
    });
    this.startBtn.addEventListener("click", () => this.startFromUi("single"));
    this.startOnlineBtn.addEventListener("click", () => {
      this.onUiClick?.();
      this.startFromUi("create");
    });
    this.joinRoomBtn.addEventListener("click", () => {
      const code = this.roomCodeInput.value.trim().toUpperCase();
      if (!code) {
        this.toast("先输入朋友给的房间码", "bad", 1800);
        this.roomCodeInput.focus();
        return;
      }
      this.onUiClick?.();
      this.startFromUi("join", code);
    });
    this.roomCodeInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") this.joinRoomBtn.click();
    });
    this.roomCodeCopyBtn.addEventListener("click", () => {
      if (!this.roomCode) return;
      const text = this.roomCode;
      const done = (): void => this.toast(`房间码已复制：${text}`, "good", 2000);
      const fail = (): void => this.toast(`复制失败，请手动抄写房间码：${text}`, "bad", 2400);
      try {
        if (navigator.clipboard?.writeText) {
          void navigator.clipboard.writeText(text).then(done, fail);
          return;
        }
      } catch {
        // ignore
      }
      fail();
    });
    this.nameInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") this.startFromUi("single");
    });

    for (const button of this.hotkeys.querySelectorAll<HTMLButtonElement>("button.key")) {
      const action = button.dataset.action;
      if (!action) continue;
      this.hotkeyButtons.push({ el: button, action });
      const down = (event: PointerEvent): void => {
        event.preventDefault();
        if (button.classList.contains("is-cooling")) return;
        try {
          button.setPointerCapture(event.pointerId);
        } catch {
          // ignore
        }
        button.classList.add("is-down");
        this.onUiClick?.();
        this.onActionDown?.(action);
      };
      const up = (event: PointerEvent): void => {
        event.preventDefault();
        if (!button.classList.contains("is-down")) return;
        button.classList.remove("is-down");
        this.onActionUp?.(action);
      };
      button.addEventListener("pointerdown", down);
      button.addEventListener("pointerup", up);
      button.addEventListener("pointercancel", up);
      button.addEventListener("lostpointercapture", () => button.classList.remove("is-down"));
      button.addEventListener("contextmenu", (e) => e.preventDefault());
    }

    asButton("view-btn").addEventListener("click", () => {
      this.onUiClick?.();
      this.onToggleView?.();
    });
    asButton("touch-view").addEventListener("click", () => {
      this.onUiClick?.();
      this.onToggleView?.();
    });
    asButton("mute-btn").addEventListener("click", () => {
      const muted = this.onToggleMute?.();
      if (muted !== undefined) this.setMuteLabel(muted);
    });
    asButton("touch-interact").addEventListener("click", () => {
      this.onUiClick?.();
      this.onTouchInteract?.();
    });

    asButton("help-btn").addEventListener("click", () => this.toggleHelp());
    asButton("event-btn").addEventListener("click", () => {
      this.onUiClick?.();
      this.onRandomEvent?.();
    });
    asButton("help-close").addEventListener("click", () => this.toggleHelp(false));
    this.helpOverlay.addEventListener("click", (event) => {
      if (event.target === this.helpOverlay) this.toggleHelp(false);
    });

    // 帮助面板里的快捷操作。
    asButton("help-event-btn").addEventListener("click", () => {
      this.onUiClick?.();
      this.toggleHelp(false);
      this.onRandomEvent?.();
    });
    asButton("voice-btn").addEventListener("click", () => {
      this.onUiClick?.();
      const enabled = this.onToggleVoice?.();
      if (enabled !== undefined) this.setVoiceLabel(enabled);
    });
    asButton("help-reset-btn").addEventListener("click", () => {
      if (typeof window.confirm === "function" && !window.confirm("确定重开猫生吗？面子、战绩、称号都会清零（外观保留）。")) return;
      this.onUiClick?.();
      this.onResetProfile?.();
      this.toggleHelp(false);
    });

    // 小屏菜单：把桌面右上角的按钮收进一个 ☰ 菜单里。
    asButton("mobile-menu-btn").addEventListener("click", (event) => {
      event.stopPropagation();
      this.onUiClick?.();
      this.mobileMenu.classList.toggle("hidden");
    });
    for (const button of Array.from(this.mobileMenu.querySelectorAll<HTMLButtonElement>("[data-mobile-action]"))) {
      button.addEventListener("click", () => {
        const action = button.dataset.mobileAction;
        this.onUiClick?.();
        this.mobileMenu.classList.add("hidden");
        if (action === "view") this.onToggleView?.();
        else if (action === "mute") {
          const muted = this.onToggleMute?.();
          if (muted !== undefined) this.setMuteLabel(muted);
        } else if (action === "event") this.onRandomEvent?.();
        else if (action === "help") this.toggleHelp(true);
      });
    }
    // 点游戏画面时收起手机菜单。
    const canvas = document.getElementById("game-canvas");
    canvas?.addEventListener("pointerdown", () => this.mobileMenu.classList.add("hidden"));
  }

  toggleHelp(force?: boolean): void {
    this.helpOpen = force ?? !this.helpOpen;
    this.helpOverlay.classList.toggle("hidden", !this.helpOpen);
    if (this.helpOpen) this.mobileMenu.classList.add("hidden");
  }

  get isHelpOpen(): boolean {
    return this.helpOpen;
  }

  setMuteLabel(muted: boolean): void {
    asButton("mute-btn").textContent = muted ? "🔇 静音" : "🔊 音效";
    const mobileMute = this.mobileMenu.querySelector<HTMLButtonElement>('[data-mobile-action="mute"]');
    if (mobileMute) mobileMute.textContent = muted ? "🔇 取消静音" : "🔊 音效";
  }

  /** 战绩、称号与开始界面的历史记录。 */
  setCareer(profile: GardenProfile): void {
    const s = profile.stats;
    const rows: [string, string | number][] = [
      ["面子", profile.face],
      ["历史最高面子", s.bestFace],
      ["猫猫斗胜场", s.wins],
      ["败场", s.losses],
      ["逃跑", s.escapes],
      ["当前连胜", s.streak],
      ["最高连胜", s.bestStreak],
      ["哈气防反", s.hahaCount],
      ["缠斗获胜", s.grappleWins],
      ["亲历事件", s.events],
      ["围观互殴", s.duelsWatched],
      ["被猫投喂", s.npcShares]
    ];
    this.careerStats.innerHTML = rows
      .map(([label, value]) => `<div class="career-stat"><span>${label}</span><b>${value}</b></div>`)
      .join("");
    const unlocked = GARDEN_TITLES.filter((title) => title.unlocked(profile));
    this.careerTitles.innerHTML =
      `<div class="titles-head">已解锁称号 <b>${unlocked.length}/${GARDEN_TITLES.length}</b></div>` +
      GARDEN_TITLES.map((title) => {
        const has = title.unlocked(profile);
        return `<span class="title-chip ${has ? "on" : "off"}" title="${title.desc}">${has ? "🏅 " : "🔒 "}${title.name}</span>`;
      }).join("");

    const played =
      profile.face !== 20 ||
      s.wins + s.losses + s.escapes + s.events + s.hahaCount + s.duelsWatched + s.grappleWins + s.npcShares > 0;
    this.startProfile.classList.toggle("hidden", !played);
    if (played) {
      const best = unlocked[unlocked.length - 1]?.name ?? "小区新面孔";
      this.startProfile.innerHTML = `<span>🐾 上次战绩</span> 面子 <b>${profile.face}</b> · 胜 <b>${s.wins}</b> / 败 <b>${s.losses}</b> · 最高连胜 <b>${s.bestStreak}</b> · 称号「<b>${best}</b>」`;
    }
  }

  // ------------------------------------------------------------ HUD 数据

  setPlayerInfo(name: string, title: string, face: number): void {
    $("hud-name").textContent = name;
    $("hud-title").textContent = title;
    $("face-value").textContent = String(face);
    $("battle-face").textContent = String(face);
    $("battle-self-name").textContent = name;
    $("battle-self-tag").textContent = title;
  }

  setLife(life: LifeSnapshot, face: number, hp: number, maxHp: number, warning = ""): void {
    const set = (id: string, value: number): void => {
      const el = document.getElementById(id);
      if (el) el.style.width = `${Math.max(0, Math.min(100, value))}%`;
    };
    set("life-hunger", life.hunger);
    set("life-water", life.water);
    set("life-energy", life.energy);
    set("life-mood", life.mood);
    set("life-litter", life.needLitter);
    const setNum = (id: string, value: number): void => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(Math.round(value));
    };
    setNum("life-hunger-num", life.hunger);
    setNum("life-water-num", life.water);
    setNum("life-energy-num", life.energy);
    setNum("life-mood-num", life.mood);
    setNum("life-litter-num", life.needLitter);
    set("life-hp", (hp / maxHp) * 100);
    $("life-hp-text").textContent = String(Math.max(0, Math.round(hp)));
    $("life-warn").textContent = warning;
    $("face-value").textContent = String(face);
    $("battle-face").textContent = String(face);
  }

  setBattle(view: BattleHudView | null): void {
    this.battleHud.classList.toggle("hidden", !view);
    this.lowHpVignette.classList.toggle("on", Boolean(view && view.self.hp > 0 && view.self.hp / Math.max(1, view.self.maxHp) < 0.3));
    if (!view) {
      this.hud.classList.remove("in-battle");
      this.hotkeys.classList.remove("in-battle");
      this.grappleUi.classList.add("hidden");
      return;
    }
    this.hud.classList.add("in-battle");
    this.hotkeys.classList.add("in-battle");
    const battle = this.battleHud;
    battle.classList.toggle("self-low", view.self.hp > 0 && view.self.hp / Math.max(1, view.self.maxHp) < 0.3);
    this.setBar("battle-self-hp", view.self.hp, view.self.maxHp);
    this.setBar("battle-enemy-hp", view.enemy.hp, view.enemy.maxHp);
    this.setBar("battle-self-morale", view.self.morale, 100);
    this.setBar("battle-enemy-morale", view.enemy.morale, 100);
    $("battle-self-name").textContent = view.self.name;
    $("battle-self-tag").textContent = view.self.tag;
    $("battle-enemy-name").textContent = view.enemy.name;
    $("battle-enemy-tag").textContent = view.enemy.tag;
    $("battle-self-hp-text").textContent = String(Math.max(0, Math.round(view.self.hp)));
    $("battle-enemy-hp-text").textContent = String(Math.max(0, Math.round(view.enemy.hp)));
    $("battle-self-morale-text").textContent = String(Math.round(view.self.morale));
    $("battle-enemy-morale-text").textContent = String(Math.round(view.enemy.morale));
    $("battle-self-damage").textContent = String(view.self.damage);
    $("battle-enemy-damage").textContent = String(view.enemy.damage);
    $("battle-self-crit").classList.toggle("hidden", !view.self.critReady);
    $("battle-enemy-crit").classList.toggle("hidden", !view.enemy.critReady);
    $("battle-self-counter").classList.toggle("hidden", !view.self.counterReady);
    this.setStatusFlag("battle-self-status", view.self.status);
    this.setStatusFlag("battle-enemy-status", view.enemy.status);
    $("battle-face").textContent = String(view.face);
  }

  private setStatusFlag(id: string, text: string): void {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle("hidden", !text);
    if (text) el.textContent = text;
  }

  private setBar(id: string, value: number, max: number): void {
    const el = document.getElementById(id);
    if (!el) return;
    el.style.width = `${Math.max(0, Math.min(100, (value / Math.max(1, max)) * 100))}%`;
  }

  updateHotkeys(view: HotkeyView): void {
    this.hotkeys.classList.toggle("in-battle", view.inBattle);
    const get = (action: string): HTMLButtonElement | undefined =>
      this.hotkeyButtons.find((b) => b.action === action)?.el;
    const q = get("q");
    const c = get("c");
    const g = get("g");
    const x = get("x");
    const f = get("f");
    if (q) q.classList.toggle("is-cooling", view.cooling.q);
    if (c) c.classList.toggle("is-cooling", view.cooling.c);
    if (g) g.classList.toggle("is-cooling", view.cooling.g);
    if (x) {
      x.classList.toggle("is-cooling", view.cooling.x);
      x.classList.toggle("defend", view.defending);
    }
    // 圆形冷却扫光：--cd-angle 从 360° 缩到 0°。
    const ratio = view.cooldownRatio;
    if (ratio) {
      const setCd = (el: HTMLButtonElement | undefined, value: number | undefined): void => {
        if (el) el.style.setProperty("--cd-angle", `${Math.round(Math.max(0, Math.min(1, value ?? 0)) * 360)}deg`);
      };
      setCd(q, ratio.q);
      setCd(c, ratio.c);
      setCd(g, ratio.g);
      setCd(x, ratio.x);
    }
    const fLabel = $("f-key-name");
    if (fLabel) fLabel.textContent = view.inBattle ? view.fLabel : "轻拍";
    const xLabel = $("x-key-name");
    if (xLabel) xLabel.textContent = view.inBattle ? "哈气" : "抽查";
    if (f) {
      f.classList.toggle("crit", view.inBattle && view.critReady && !view.grappleActive);
      f.classList.toggle("counter", view.inBattle && !view.critReady && view.counterReady && !view.grappleActive);
      f.classList.toggle("grapple", view.inBattle && view.grappleActive);
    }
  }

  setGrapple(view: GrappleView | null): void {
    this.grappleUi.classList.toggle("hidden", !view);
    if (!view) return;
    $("grapple-self").textContent = String(view.self);
    $("grapple-enemy").textContent = String(view.enemy);
    $("grapple-timer").textContent = `${Math.max(0, view.remaining).toFixed(1)}s`;
    const total = Math.max(1, view.self + view.enemy);
    const fill = $("grapple-fill");
    fill.style.width = `${(view.self / total) * 100}%`;
  }

  setPrompt(text: string | null, key = "E"): void {
    this.promptEl.classList.toggle("hidden", !text);
    if (text) {
      const kbd = this.promptEl.querySelector("kbd");
      if (kbd) kbd.textContent = key;
      $("prompt-text").textContent = text;
    }
  }

  setResidentHint(text: string | null): void {
    this.residentHintEl.classList.toggle("hidden", !text);
    if (text) $("resident-hint-text").textContent = text;
  }

  setInteractProgress(label: string | null, progress: number | null): void {
    this.interactProgress.classList.toggle("hidden", !label);
    if (label) {
      $("interact-label").textContent = label;
      const fill = $("interact-fill");
      if (fill) fill.style.width = `${Math.max(0, Math.min(100, (progress ?? 0) * 100))}%`;
    }
  }

  setPointerLocked(locked: boolean): void {
    this.pointerHint.classList.toggle("hidden", locked);
  }

  setDownOverlay(visible: boolean, sub = ""): void {
    this.downOverlay.classList.toggle("hidden", !visible);
    if (visible) $("down-sub").textContent = sub;
  }

  showEvent(title: string, desc: string, durationMs = 4200): void {
    $("event-title").textContent = title;
    $("event-desc").textContent = desc;
    this.eventBanner.classList.remove("hidden");
    window.clearTimeout(this.eventTimer);
    this.eventTimer = window.setTimeout(() => this.eventBanner.classList.add("hidden"), durationMs);
  }

  showCenterBanner(title: string, sub = "", tone: "" | "danger" | "calm" = "", durationMs = 1500): void {
    const titleEl = $("center-banner-title");
    const subEl = $("center-banner-sub");
    titleEl.textContent = title;
    subEl.textContent = sub;
    subEl.style.display = sub ? "" : "none";
    this.centerBanner.classList.remove("hidden", "danger", "calm");
    if (tone) this.centerBanner.classList.add(tone);
    window.clearTimeout(this.centerTimer);
    this.centerTimer = window.setTimeout(() => this.centerBanner.classList.add("hidden"), durationMs);
  }

  toast(text: string, kind: "" | "good" | "bad" | "event" = "", durationMs = 4400): void {
    const el = document.createElement("div");
    el.className = `toast ${kind}`;
    el.textContent = text;
    this.toasts.append(el);
    const children = Array.from(this.toasts.children);
    if (children.length > 4) children[0].remove();
    window.setTimeout(() => el.classList.add("fade"), durationMs - 400);
    window.setTimeout(() => el.remove(), durationMs);
  }

  flash(color: string, alpha = 0.45, durationMs = 160): void {
    window.clearTimeout(this.flashTimer);
    this.flashEl.style.transition = "none";
    this.flashEl.style.background = color;
    this.flashEl.style.opacity = String(alpha);
    requestAnimationFrame(() => {
      this.flashEl.style.transition = `opacity ${durationMs}ms ease-out`;
      this.flashEl.style.opacity = "0";
    });
  }

  // ------------------------------------------------------------ 头顶名牌

  addNameplate(key: string, kind: "cat" | "resident", name: string, sub: string): void {
    if (this.nameplateEls.has(key)) return;
    const el = document.createElement("div");
    el.className = `nameplate ${kind}`;
    const nameEl = document.createElement("span");
    nameEl.className = "np-name";
    nameEl.textContent = name;
    const subEl = document.createElement("span");
    subEl.className = "np-sub";
    subEl.textContent = sub;
    el.append(nameEl, subEl);
    let meter: HTMLElement | null = null;
    let fill: HTMLElement | null = null;
    if (kind === "cat") {
      meter = document.createElement("span");
      meter.className = "np-gaze hidden";
      fill = document.createElement("i");
      meter.append(fill);
      el.append(meter);
    }
    this.nameplates.append(el);
    this.nameplateEls.set(key, { el, sub: subEl, meter, fill });
  }

  placeNameplate(
    key: string,
    payload: {
      x: number;
      y: number;
      visible: boolean;
      target?: boolean;
      gaze?: number;
      sub?: string;
      down?: boolean;
      name?: string;
    }
  ): void {
    const item = this.nameplateEls.get(key);
    if (!item) return;
    item.el.style.display = payload.visible ? "flex" : "none";
    if (!payload.visible) return;
    item.el.style.transform = `translate3d(${payload.x.toFixed(1)}px, ${payload.y.toFixed(1)}px, 0) translate(-50%, -100%)`;
    item.el.classList.toggle("target", !!payload.target);
    item.el.classList.toggle("down", !!payload.down);
    if (payload.sub !== undefined) item.sub.textContent = payload.sub;
    if (payload.target && item.meter && item.fill) {
      item.meter.classList.remove("hidden");
      item.fill.style.width = `${Math.max(0, Math.min(1, payload.gaze ?? 0)) * 100}%`;
    } else if (item.meter) {
      item.meter.classList.add("hidden");
    }
  }

  removeNameplate(key: string): void {
    const item = this.nameplateEls.get(key);
    if (!item) return;
    item.el.remove();
    this.nameplateEls.delete(key);
  }

  /** 语音开关按钮文案。 */
  setVoiceLabel(enabled: boolean): void {
    const btn = asButton("voice-btn");
    btn.textContent = enabled ? "🗣 语音：开" : "🔇 语音：关";
    btn.classList.toggle("is-off", !enabled);
  }

  /** 联机状态角标：传 null 隐藏（单机模式）。 */
  setNetStatus(text: string | null, kind: "online" | "warn" | "bad" = "online"): void {
    this.netBadge.classList.toggle("hidden", !text);
    if (!text) return;
    if (this.netBadge.textContent !== text) this.netBadge.textContent = text;
    this.netBadge.dataset.kind = kind;
  }

  /** HUD 显示当前房间码；传 null 隐藏（单机 / 断开）。 */
  setRoomCode(code: string | null): void {
    this.roomCode = code ?? "";
    this.roomCodeEl.classList.toggle("hidden", !code);
    if (code && this.roomCodeText.textContent !== code) this.roomCodeText.textContent = code;
  }

  // ------------------------------------------------------------ canvas 查询

  getMinimapContext(): { ctx: CanvasRenderingContext2D; width: number; height: number } | null {
    const canvas = document.getElementById("minimap") as HTMLCanvasElement | null;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return null;
    return { ctx, width: canvas.width, height: canvas.height };
  }

  hideProgressUi(): void {
    this.setInteractProgress(null, null);
    this.setPrompt(null);
    this.setResidentHint(null);
  }
}
