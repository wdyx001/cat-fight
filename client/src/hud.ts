import type {
  EncounterSnapshot,
  PlayerSnapshot,
  ServerEvent,
  SnapshotMessage
} from "../../shared/protocol";
import * as C from "../../shared/constants";

export type ActionName =
  | "primary"
  | "leave"
  | "nei"
  | "haqi"
  | "laowu"
  | "light"
  | "heavy"
  | "enh30"
  | "enh60"
  | "enh90"
  | "detach"
  | "emote"
  | "grappleClick"
  | "mute";

export interface HudCallbacks {
  onAction: (action: ActionName) => void;
  getServerNow: () => number;
  getRtt: () => number | null;
}

interface ActionButton {
  button: HTMLButtonElement;
  label: HTMLSpanElement;
  key: HTMLElement;
  baseLabel: string;
  action: ActionName;
}

const STATE_LABEL: Record<C.PlayerState, string> = {
  explore: "探索",
  encounter: "相遇",
  puff: "炸毛对峙",
  quarrel: "吵架",
  battle: "战斗",
  grapple: "缠斗",
  exit: "结算"
};

const CONTROL_LABEL: Record<C.ControlType, string> = {
  choke: "噎住",
  daze: "懵了",
  hitstun: "硬直",
  grapple_stun: "硬直"
};

const STAGE_LABEL: Record<EncounterSnapshot["stage"], string> = {
  encounter: "相遇确认",
  puff: "炸毛对峙",
  quarrel: "吵架",
  battle: "战斗",
  grapple: "缠斗"
};

function byId<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`missing HUD element #${id}`);
  return el as T;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function formatSeconds(ms: number): string {
  return `${Math.max(0, ms / 1000).toFixed(1)}s`;
}

function distance(a: { x: number; y: number }, b: { x: number; y: number }): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export class Hud {
  private readonly hudEl = byId<HTMLDivElement>("hud");
  private readonly selfNameEl = byId<HTMLSpanElement>("self-name");
  private readonly selfStateEl = byId<HTMLSpanElement>("self-state");
  private readonly hpFill = byId<HTMLSpanElement>("hp-fill");
  private readonly hpText = byId<HTMLSpanElement>("hp-text");
  private readonly qiFill = byId<HTMLSpanElement>("qi-fill");
  private readonly qiText = byId<HTMLSpanElement>("qi-text");
  private readonly selfBuffs = byId<HTMLDivElement>("self-buffs");

  private readonly duelPanel = byId<HTMLElement>("duel-panel");
  private readonly duelStage = byId<HTMLSpanElement>("duel-stage");
  private readonly duelTimer = byId<HTMLSpanElement>("duel-timer");
  private readonly duelSelfName = byId<HTMLSpanElement>("duel-self-name");
  private readonly duelOppName = byId<HTMLSpanElement>("duel-opp-name");
  private readonly oppHpFill = byId<HTMLSpanElement>("opp-hp-fill");
  private readonly oppHpText = byId<HTMLSpanElement>("opp-hp-text");
  private readonly oppQiFill = byId<HTMLSpanElement>("opp-qi-fill");
  private readonly oppQiText = byId<HTMLSpanElement>("opp-qi-text");
  private readonly duelFlags = byId<HTMLDivElement>("duel-flags");
  private readonly grappleBox = byId<HTMLDivElement>("grapple-box");
  private readonly grappleSelfName = byId<HTMLSpanElement>("grapple-self-name");
  private readonly grappleOppName = byId<HTMLSpanElement>("grapple-opp-name");
  private readonly grappleSelfCount = byId<HTMLSpanElement>("grapple-self-count");
  private readonly grappleOppCount = byId<HTMLSpanElement>("grapple-opp-count");
  private readonly grappleFill = byId<HTMLSpanElement>("grapple-fill");
  private readonly grappleTimer = byId<HTMLDivElement>("grapple-timer");

  private readonly connDot = byId<HTMLSpanElement>("conn-dot");
  private readonly connText = byId<HTMLSpanElement>("conn-text");
  private readonly roomInfo = byId<HTMLDivElement>("room-info");
  private readonly muteBtn = byId<HTMLButtonElement>("mute-btn");
  private readonly actionBar = byId<HTMLDivElement>("action-bar");
  private readonly centerMessage = byId<HTMLDivElement>("center-message");
  private readonly eventLog = byId<HTMLDivElement>("event-log");
  private readonly toastLayer = byId<HTMLDivElement>("toast-layer");

  private readonly buttons = new Map<ActionName, ActionButton>();

  private snapshot: SnapshotMessage | null = null;
  private self: PlayerSnapshot | null = null;
  private opponent: PlayerSnapshot | null = null;
  private encounter: EncounterSnapshot | null = null;
  private nearestTargetId: string | null = null;
  private lastTimerRender = 0;
  private logLines: HTMLDivElement[] = [];

  private readonly callbacks: HudCallbacks;

  constructor(callbacks: HudCallbacks) {
    this.callbacks = callbacks;
    this.buildActionButtons();

    for (const btn of this.actionBar.querySelectorAll<HTMLButtonElement>(".act-btn")) {
      btn.addEventListener("click", () => {
        const action = btn.dataset.action as ActionName | undefined;
        btn.blur();
        if (action) this.callbacks.onAction(action);
      });
    }
    this.muteBtn.addEventListener("click", () => {
      this.muteBtn.blur();
      this.callbacks.onAction("mute");
    });
  }

  show(): void {
    this.hudEl.classList.remove("hidden");
  }

  hide(): void {
    this.hudEl.classList.add("hidden");
  }

  getNearestTargetId(): string | null {
    return this.nearestTargetId;
  }

  setMutedLabel(muted: boolean): void {
    this.muteBtn.textContent = muted ? "🔇 音效关" : "🔊 音效";
  }

  setConnection(text: string, kind: "ok" | "warn" | "error" | "info"): void {
    this.connText.textContent = text;
    this.connDot.className = "dot";
    if (kind !== "info") this.connDot.classList.add(kind);
  }

  log(text: string): void {
    const line = document.createElement("div");
    line.className = "log-line";
    line.textContent = text;
    this.eventLog.appendChild(line);
    this.logLines.push(line);
    while (this.logLines.length > 4) {
      const old = this.logLines.shift();
      old?.remove();
    }
    window.setTimeout(() => {
      line.remove();
      this.logLines = this.logLines.filter((l) => l !== line);
    }, 6000);
  }

  toast(text: string): void {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = text;
    this.toastLayer.appendChild(el);
    window.setTimeout(() => {
      el.classList.add("fade");
      window.setTimeout(() => el.remove(), 400);
    }, 1500);
  }

  updateSnapshot(snapshot: SnapshotMessage): void {
    this.snapshot = snapshot;
    this.self = snapshot.players.find((p) => p.id === snapshot.selfId) ?? null;
    this.encounter = snapshot.encounter;
    this.opponent = null;
    if (this.encounter && this.self) {
      const oppId = this.encounter.a === this.self.id ? this.encounter.b : this.encounter.a;
      this.opponent = snapshot.players.find((p) => p.id === oppId) ?? null;
    }
    this.nearestTargetId = this.findNearestTarget();
    this.renderStatic(snapshot);
    this.updateTimers(true);
  }

  addLocalEvent(event: ServerEvent): void {
    if (event.kind === "toast" && event.text) {
      this.log(event.text);
      this.toast(event.text);
    }
  }

  /** 每帧调用；内部会节流到约 20Hz，只改计时文本。 */
  updateTimers(force = false): void {
    const now = this.callbacks.getServerNow();
    if (!force && now - this.lastTimerRender < 45) return;
    this.lastTimerRender = now;

    const self = this.self;
    if (!self) return;

    // 自 buff 行：蓄势、内个、无敌、脱战读条
    const buffs: string[] = [];
    if (self.enhancedTier) {
      const mult = C.ENHANCE_MULTIPLIER[self.enhancedTier];
      buffs.push(`蓄势 +${Math.round((mult - 1) * 100)}%`);
    }
    if (self.comboCount > 0) {
      buffs.push(`内个 ${self.comboCount}/8 (${formatSeconds(self.comboRemainingMs)})`);
    }
    if (self.invulnUntil > now) buffs.push(`无敌 ${formatSeconds(self.invulnUntil - now)}`);
    if (self.detachEnd !== null) buffs.push(`脱战读条 ${formatSeconds(Math.max(0, self.detachEnd - now))}`);
    this.selfBuffs.textContent = buffs.join(" · ");

    // 中央提示：死亡 / 控制 / 过渡
    let center = "";
    if (self.dead) {
      center = self.respawnAt !== null ? `喵呜！重生中 ${formatSeconds(Math.max(0, self.respawnAt - now))}` : "重生中…";
    } else if (self.control) {
      const label = CONTROL_LABEL[self.control.type];
      center = `${label} ${formatSeconds(Math.max(0, self.control.until - now))}`;
    } else if (self.state === "exit") {
      center = "结算中…";
    }
    this.centerMessage.textContent = center;
    this.centerMessage.classList.toggle("hidden", center.length === 0);

    // 对决/缠斗计时
    const enc = this.encounter;
    if (enc) {
      const timerEl = this.duelTimer;
      if (enc.stage === "grapple" && enc.grapple) {
        const g = enc.grapple;
        const remaining = Math.max(0, g.endAt - now);
        timerEl.textContent = formatSeconds(remaining);
        const selfIsA = this.self?.id === enc.a;
        const selfClicks = selfIsA ? g.clickA : g.clickB;
        const oppClicks = selfIsA ? g.clickB : g.clickA;
        this.grappleSelfCount.textContent = String(selfClicks);
        this.grappleOppCount.textContent = String(oppClicks);
        this.grappleSelfCount.classList.toggle("leading", selfClicks > oppClicks);
        this.grappleOppCount.classList.toggle("leading", oppClicks > selfClicks);
        this.grappleFill.style.width = `${clamp01(selfClicks / g.cap) * 100}%`;
        this.grappleTimer.textContent = `剩余 ${formatSeconds(remaining)} · 最多 ${g.cap} 次 · 每次间隔 ≥80ms`;
      } else if (enc.stage !== "grapple") {
        timerEl.textContent = formatSeconds(Math.max(0, enc.stageEndsAt - now));
      }
    }
  }

  private renderStatic(snapshot: SnapshotMessage): void {
    const self = this.self;
    if (!self) {
      this.duelPanel.classList.add("hidden");
      this.hideAllActions();
      return;
    }
    const now = this.callbacks.getServerNow();
    const rtt = this.callbacks.getRtt();

    this.selfNameEl.textContent = self.name;
    this.selfStateEl.textContent = self.dead
      ? "重生中"
      : self.control
        ? CONTROL_LABEL[self.control.type]
        : STATE_LABEL[self.state];

    const hp = clamp01(self.hp / C.HP_MAX);
    this.hpFill.style.width = `${hp * 100}%`;
    this.hpText.textContent = `${Math.round(self.hp)}`;
    const qi = clamp01(self.qi / C.QI_MAX);
    this.qiFill.style.width = `${qi * 100}%`;
    this.qiText.textContent = `${Math.floor(self.qi)}`;

    this.roomInfo.textContent = `房间 ${snapshot.room.players}/${snapshot.room.max} · 延迟 ${rtt === null ? "—" : `${Math.round(rtt)}ms`}`;

    const enc = this.encounter;
    const opp = this.opponent;
    if (!enc || !opp) {
      this.duelPanel.classList.add("hidden");
      this.grappleBox.classList.add("hidden");
    } else {
      this.duelPanel.classList.remove("hidden");
      this.duelStage.textContent = STAGE_LABEL[enc.stage];
      this.duelSelfName.textContent = self.name;
      this.duelOppName.textContent = opp.name;
      this.duelTimer.textContent = formatSeconds(
        enc.stage === "grapple" && enc.grapple ? enc.grapple.endAt - now : enc.stageEndsAt - now
      );

      this.oppHpFill.style.width = `${clamp01(opp.hp / C.HP_MAX) * 100}%`;
      this.oppHpText.textContent = `${Math.round(opp.hp)}`;
      this.oppQiFill.style.width = `${clamp01(opp.qi / C.QI_MAX) * 100}%`;
      this.oppQiText.textContent = `${Math.floor(opp.qi)}`;

      const flags: string[] = [];
      const check = (v: boolean): string => (v ? "✓" : "✗");
      switch (enc.stage) {
        case "encounter":
          if (self.isInitiator) {
            flags.push("已发出相遇请求，等待对方确认（R 取消）");
          } else if (self.encounterConfirm) {
            flags.push("已确认，等待发起方…");
          } else {
            flags.push("对方想和你碰一碰：E 确认 / R 拒绝");
          }
          break;
        case "puff":
          flags.push(`开吵确认：你 ${check(self.readyQuarrel)} · 对方 ${check(opp.readyQuarrel)}（≤3m 才能开吵）`);
          flags.push("倒计时结束会自动进入吵架；可先和平离开");
          break;
        case "quarrel":
          flags.push(`开打确认：你 ${check(self.readyBattle)} · 对方 ${check(opp.readyBattle)}`);
          flags.push("J 连打内个积气势 · K 哈气打断 · L 老吴压制 · 1/2/3 蓄势");
          break;
        case "battle":
          flags.push("双方 200ms 内同时拍击 → 缠斗");
          flags.push("J 轻拍 / K 重拍 · 鼠标瞄准 · R 脱战（2s 读条，受击打断）");
          break;
        case "grapple":
          flags.push("只有连点有效 · 差值越大伤害越高");
          break;
      }
      this.duelFlags.textContent = flags.join("　|　");

      if (enc.stage === "grapple" && enc.grapple) {
        this.grappleBox.classList.remove("hidden");
        this.grappleSelfName.textContent = self.name;
        this.grappleOppName.textContent = opp.name;
        this.grappleSelfCount.textContent = "0";
        this.grappleOppCount.textContent = "0";
        this.grappleFill.style.width = "0%";
        this.grappleTimer.textContent = "";
      } else {
        this.grappleBox.classList.add("hidden");
      }
    }

    this.updateActionButtons(snapshot, self, opp, enc, now);
  }

  private findNearestTarget(): string | null {
    const snapshot = this.snapshot;
    const self = this.self;
    if (!snapshot || !self) return null;
    if (self.state !== "explore" || self.dead || self.control) return null;
    let best: { id: string; d: number } | null = null;
    for (const p of snapshot.players) {
      if (p.id === self.id) continue;
      if (p.state !== "explore" || p.dead || p.control || !p.connected) continue;
      const d = distance(self, p);
      if (d <= C.ENCOUNTER_RANGE + 0.01 && (!best || d < best.d)) best = { id: p.id, d };
    }
    return best?.id ?? null;
  }

  private updateActionButtons(
    snapshot: SnapshotMessage,
    self: PlayerSnapshot,
    opp: PlayerSnapshot | null,
    enc: EncounterSnapshot | null,
    now: number
  ): void {
    this.hideAllActions();
    if (self.dead) return;
    const blocked = self.control !== null;
    const stage = enc?.stage ?? null;
    const show = (
      action: ActionName,
      visible: boolean,
      disabled = false,
      label?: string
    ): void => {
      const b = this.buttons.get(action);
      if (!b) return;
      if (label !== undefined) b.label.textContent = label;
      b.button.hidden = !visible;
      b.button.disabled = disabled;
    };

    const skillLocked = blocked || self.skill !== null;
    const actionLocked = blocked || self.attack !== null || self.skill !== null || self.detachEnd !== null;
    const enhanceLocked = actionLocked || self.enhancedTier !== 0;

    // 表情：除控制/退出/缠斗/死亡外可用
    show(
      "emote",
      !blocked && self.state !== "exit" && self.state !== "grapple",
      false
    );

    if (stage === null) {
      if (self.state === "explore") {
        show("primary", this.nearestTargetId !== null, this.nearestTargetId === null, "互动");
      }
      show("enh30", false);
      return;
    }

    switch (stage) {
      case "encounter": {
        const isTarget = !self.isInitiator;
        show(
          "primary",
          isTarget && !self.encounterConfirm,
          blocked,
          "确认"
        );
        show("leave", true, blocked, isTarget ? "拒绝" : "取消");
        break;
      }
      case "puff": {
        show("primary", true, blocked || self.readyQuarrel, self.readyQuarrel ? "已确认" : "开吵");
        show("leave", true, blocked, "和平离开");
        break;
      }
      case "quarrel": {
        show("primary", true, blocked || self.readyBattle, self.readyBattle ? "已确认" : "开打");
        show("leave", true, blocked, "和平离开");
        show("nei", true, skillLocked);
        show("haqi", true, skillLocked || now < self.cooldowns.haqi);
        show("laowu", true, skillLocked || now < self.cooldowns.laowu);
        show("enh30", true, enhanceLocked || self.qi < 30);
        show("enh60", true, enhanceLocked || self.qi < 60);
        show("enh90", true, enhanceLocked || self.qi < 90);
        break;
      }
      case "battle": {
        show("light", true, actionLocked || now < self.cooldowns.light);
        show("heavy", true, actionLocked || now < self.cooldowns.heavy);
        show("enh30", true, enhanceLocked || self.qi < 30);
        show("enh60", true, enhanceLocked || self.qi < 60);
        show("enh90", true, enhanceLocked || self.qi < 90);
        show("detach", true, blocked || self.attack !== null || self.skill !== null || self.detachEnd !== null);
        break;
      }
      case "grapple": {
        show("grappleClick", true, blocked, "连点拍击！");
        break;
      }
    }
    void snapshot;
    void opp;
    void enc;
  }

  private hideAllActions(): void {
    for (const b of this.buttons.values()) {
      b.button.hidden = true;
      b.button.disabled = false;
      b.label.textContent = b.baseLabel;
    }
  }

  private buildActionButtons(): void {
    const defs: Array<{
      action: ActionName;
      label: string;
      key: string;
      accent?: boolean;
    }> = [
      { action: "primary", label: "互动", key: "E", accent: true },
      { action: "leave", label: "拒绝/离开", key: "R" },
      { action: "grappleClick", label: "连点拍击！", key: "J/空格/左键", accent: true },
      { action: "nei", label: "内个", key: "J" },
      { action: "haqi", label: "哈气", key: "K" },
      { action: "laowu", label: "老吴", key: "L" },
      { action: "light", label: "轻拍", key: "J" },
      { action: "heavy", label: "重拍", key: "K" },
      { action: "enh30", label: "蓄势30", key: "1" },
      { action: "enh60", label: "蓄势60", key: "2" },
      { action: "enh90", label: "蓄势90", key: "3" },
      { action: "detach", label: "脱战 2s", key: "R" },
      { action: "emote", label: "表情", key: "X" }
    ];

    for (const def of defs) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `act-btn${def.accent ? " accent" : ""}`;
      button.dataset.action = def.action;
      button.hidden = true;

      const label = document.createElement("span");
      label.textContent = def.label;
      const kbd = document.createElement("kbd");
      kbd.textContent = def.key;

      button.append(label, kbd);
      this.actionBar.appendChild(button);
      this.buttons.set(def.action, {
        button,
        label,
        key: kbd,
        baseLabel: def.label,
        action: def.action
      });
    }

    // 给较长的操作栏按钮加一点提示样式
    const primary = this.buttons.get("primary");
    if (primary) primary.button.classList.add("primary");
  }
}
