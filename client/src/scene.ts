import Phaser from "phaser";
import * as C from "../../shared/constants";
import type {
  AttackType,
  ControlType
} from "../../shared/constants";
import type {
  EncounterSnapshot,
  PlayerSnapshot,
  ServerEvent,
  SnapshotMessage
} from "../../shared/protocol";
import type { NetClient } from "./net";
import { Hud, type ActionName } from "./hud";
import { Sfx } from "./sfx";

interface PlayerView {
  root: Phaser.GameObjects.Container;
  cat: Phaser.GameObjects.Image;
  ring: Phaser.GameObjects.Graphics;
  aura: Phaser.GameObjects.Graphics;
  bars: Phaser.GameObjects.Graphics;
  nameText: Phaser.GameObjects.Text;
  statusText: Phaser.GameObjects.Text;
  targetX: number;
  targetY: number;
  labelOffset: number;
  ps: PlayerSnapshot;
}

const PPM = C.PIXELS_PER_METER;
const WORLD_W = C.MAP_SIZE * PPM;
const WORLD_H = C.MAP_SIZE * PPM;
const CAT_SCALE = 0.62;

const CONTROL_TEXT: Record<ControlType, string> = {
  choke: "噎住",
  daze: "懵了",
  hitstun: "硬直",
  grapple_stun: "硬直"
};

const CAT_COLORS = [
  0xffb347, 0x7ec8ff, 0xff9bb3, 0xb7e987, 0xc3a6ff, 0xffe066,
  0x8de8d5, 0xff8c8c, 0xb0d9ff, 0xf2c48d
];

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export class MainScene extends Phaser.Scene {
  private readonly net: NetClient;
  private hud!: Hud;
  private sfx!: Sfx;

  private views = new Map<string, PlayerView>();
  private snapshot: SnapshotMessage | null = null;
  private selfId = "";
  private selfPs: PlayerSnapshot | null = null;
  private encounter: EncounterSnapshot | null = null;
  private localPos = { x: C.MAP_CENTER, y: C.MAP_CENTER };
  private localInitialized = false;

  private keysDown = new Set<string>();
  private moveAccumulator = 0;
  private aimGraphics!: Phaser.GameObjects.Graphics;

  private previousStage: string | null = null;
  private previousSkill = new Map<string, string>();

  private readonly onKeyDownBound = (event: KeyboardEvent): void => this.onKeyDown(event);
  private readonly onKeyUpBound = (event: KeyboardEvent): void => this.onKeyUp(event);
  private readonly onBlurBound = (): void => this.keysDown.clear();
  private readonly onPointerDownBound = (pointer: Phaser.Input.Pointer): void =>
    this.onPointerDown(pointer);

  constructor(net: NetClient) {
    super("main");
    this.net = net;
  }

  create(): void {
    this.sfx = new Sfx();
    this.sfx.unlock();

    this.makeTextures();
    this.drawWorld();
    this.aimGraphics = this.add.graphics().setDepth(90);

    this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
    this.cameras.main.setBackgroundColor("#2d4a2f");

    this.hud = new Hud({
      onAction: (action) => this.performAction(action),
      getServerNow: () => this.net.serverNow(),
      getRtt: () => this.net.getRtt()
    });
    this.hud.show();
    this.hud.setConnection("已连接", "ok");
    this.net.onStatus = (text, kind) => {
      this.hud.setConnection(text, kind);
      if (kind === "warn" || kind === "error") this.hud.log(text);
    };

    this.net.bindHandlers(
      (snapshot) => this.onSnapshot(snapshot),
      (event) => this.onEvent(event)
    );

    window.addEventListener("keydown", this.onKeyDownBound, { passive: false });
    window.addEventListener("keyup", this.onKeyUpBound, { passive: false });
    window.addEventListener("blur", this.onBlurBound);
    this.input.on("pointerdown", this.onPointerDownBound);
    this.input.mouse?.disableContextMenu();
    this.events.once("shutdown", () => this.cleanup());

    this.hud.log("WASD 移动靠近其他猫，按 E 发起相遇。");
  }

  private cleanup(): void {
    window.removeEventListener("keydown", this.onKeyDownBound);
    window.removeEventListener("keyup", this.onKeyUpBound);
    window.removeEventListener("blur", this.onBlurBound);
    this.input.off("pointerdown", this.onPointerDownBound);
  }

  // -------------------------------------------------------------------------
  // 贴图与地图
  // -------------------------------------------------------------------------

  private makeTextures(): void {
    this.makeGroundTexture();
    this.makeCatTexture();
  }

  private makeGroundTexture(): void {
    const g = this.add.graphics();
    const rng = new Phaser.Math.RandomDataGenerator(["catfight-v1-ground"]);
    g.fillStyle(0x7fbf6a, 1);
    g.fillRect(0, 0, 512, 512);

    const patches = [0x74b261, 0x8ccb78, 0x6fa85e, 0x86c575, 0x79b867];
    for (let i = 0; i < 70; i++) {
      const color = patches[rng.between(0, patches.length - 1)];
      g.fillStyle(color, rng.realInRange(0.18, 0.42));
      g.fillCircle(rng.between(0, 512), rng.between(0, 512), rng.between(8, 34));
    }
    // 小草与小花
    for (let i = 0; i < 80; i++) {
      const x = rng.between(8, 504);
      const y = rng.between(8, 504);
      g.lineStyle(1, 0x4f8f4a, 0.45);
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x - 3, y - 6);
      g.moveTo(x, y);
      g.lineTo(x, y - 8);
      g.moveTo(x, y);
      g.lineTo(x + 3, y - 5);
      g.strokePath();
    }
    for (let i = 0; i < 26; i++) {
      const x = rng.between(14, 498);
      const y = rng.between(14, 498);
      g.fillStyle(i % 3 === 0 ? 0xffe9a8 : 0xffffff, 0.75);
      g.fillCircle(x, y, 2.4);
      g.fillStyle(0xffd166, 1);
      g.fillCircle(x, y, 1);
    }
    g.generateTexture("catfight-ground", 512, 512);
    g.destroy();
  }

  private makeCatTexture(): void {
    const g = this.add.graphics();

    // 尾巴
    g.lineStyle(8, 0x3c3c3c, 1);
    g.beginPath();
    g.moveTo(17, 42);
    g.lineTo(9, 49);
    g.lineTo(5, 41);
    g.strokePath();
    g.lineStyle(5, 0xffffff, 1);
    g.beginPath();
    g.moveTo(17, 42);
    g.lineTo(9, 49);
    g.lineTo(5, 41);
    g.strokePath();

    // 耳朵（深色描边后白色填充，白色部分会被 tint 染色）
    g.fillStyle(0x3c3c3c, 1);
    g.fillTriangle(12, 25, 18, 3, 32, 19);
    g.fillTriangle(52, 25, 46, 3, 32, 19);
    g.fillStyle(0xffffff, 1);
    g.fillTriangle(15, 23, 19, 8, 29, 19);
    g.fillTriangle(49, 23, 45, 8, 35, 19);
    g.fillStyle(0xff9aa9, 0.85);
    g.fillTriangle(18, 18, 21, 11, 26, 18);
    g.fillTriangle(46, 18, 43, 11, 38, 18);

    // 身体
    g.fillStyle(0x3c3c3c, 1);
    g.fillEllipse(32, 36, 42, 36);
    g.fillStyle(0xffffff, 1);
    g.fillEllipse(32, 36, 38, 32);

    // 虎斑
    g.fillStyle(0x999999, 0.5);
    g.fillRoundedRect(20, 31, 24, 3, 1.5);
    g.fillRoundedRect(22, 37, 20, 3, 1.5);
    g.fillRoundedRect(24, 43, 16, 2.5, 1.2);

    // 眼睛、鼻子、胡须
    g.fillStyle(0x232323, 1);
    g.fillCircle(26, 27, 2.1);
    g.fillCircle(38, 27, 2.1);
    g.fillStyle(0xffffff, 0.9);
    g.fillCircle(26.7, 26.3, 0.7);
    g.fillCircle(38.7, 26.3, 0.7);
    g.fillStyle(0xff8fa3, 1);
    g.fillTriangle(30, 31, 34, 31, 32, 34);
    g.lineStyle(1, 0x3a3a3a, 0.6);
    g.beginPath();
    g.moveTo(22, 31);
    g.lineTo(13, 29);
    g.moveTo(22, 33);
    g.lineTo(14, 35);
    g.moveTo(42, 31);
    g.lineTo(51, 29);
    g.moveTo(42, 33);
    g.lineTo(50, 35);
    g.strokePath();

    g.generateTexture("catfight-cat", 64, 64);
    g.destroy();
  }

  private drawWorld(): void {
    const mapW = WORLD_W;
    const mapH = WORLD_H;
    this.add.tileSprite(0, 0, mapW, mapH, "catfight-ground").setOrigin(0).setDepth(0);

    const grid = this.add.graphics().setDepth(1);
    grid.lineStyle(1, 0x17361b, 0.2);
    for (let i = 0; i <= C.MAP_SIZE; i += 10) {
      const x = i * PPM;
      const y = i * PPM;
      grid.lineBetween(x, 0, x, mapH);
      grid.lineBetween(0, y, mapW, y);
    }
    // 出生点圆环与中心标记（纯装饰，帮助玩家找到其他猫）
    grid.lineStyle(2, 0xffffff, 0.1);
    grid.strokeCircle(C.MAP_CENTER * PPM, C.MAP_CENTER * PPM, C.SPAWN_RING_RADIUS * PPM);
    for (let i = 0; i < C.SPAWN_POINT_COUNT; i++) {
      const angle = (i / C.SPAWN_POINT_COUNT) * Math.PI * 2 - Math.PI / 2;
      const x = (C.MAP_CENTER + Math.cos(angle) * C.SPAWN_RING_RADIUS) * PPM;
      const y = (C.MAP_CENTER + Math.sin(angle) * C.SPAWN_RING_RADIUS) * PPM;
      grid.fillStyle(0xffe9a8, 0.25);
      grid.fillCircle(x, y, 8);
    }
    grid.lineStyle(8, 0x3d2e1d, 0.95);
    grid.strokeRect(0, 0, mapW, mapH);

    const title = this.add.text(C.MAP_CENTER * PPM, 18 * PPM, "猫 猫 大 草 坪", {
      fontFamily: '"Microsoft YaHei", "Segoe UI", sans-serif',
      fontSize: "24px",
      color: "#e9f6e6",
      stroke: "#203522",
      strokeThickness: 4
    });
    title.setOrigin(0.5).setAlpha(0.5).setDepth(1);
  }

  // -------------------------------------------------------------------------
  // 网路事件
  // -------------------------------------------------------------------------

  private onSnapshot(snapshot: SnapshotMessage): void {
    const previousSelfId = this.selfId;
    this.snapshot = snapshot;
    this.selfId = snapshot.selfId;
    if (previousSelfId !== this.selfId) this.localInitialized = false;

    const now = this.net.serverNow();
    const self = snapshot.players.find((p) => p.id === snapshot.selfId) ?? null;
    this.selfPs = self;
    this.encounter = snapshot.encounter;

    const partnerId = snapshot.encounter
      ? snapshot.encounter.a === snapshot.selfId
        ? snapshot.encounter.b
        : snapshot.encounter.a
      : null;

    if (self) {
      const error = Math.hypot(self.x - this.localPos.x, self.y - this.localPos.y);
      const mobile = this.canLocalMove(self);
      if (!this.localInitialized || !mobile || error > 1.25) {
        this.localPos.x = self.x;
        this.localPos.y = self.y;
        this.localInitialized = true;
      } else if (error > 0.02) {
        // 轻微校正：平时让预测位置贴近服务器权威位置。
        this.localPos.x += (self.x - this.localPos.x) * 0.15;
        this.localPos.y += (self.y - this.localPos.y) * 0.15;
      }
    }

    const present = new Set(snapshot.players.map((p) => p.id));
    const proximityCount = new Map<string, number>();
    for (const ps of snapshot.players) {
      let count = 0;
      for (const other of snapshot.players) {
        if (other.id === ps.id || other.id > ps.id) continue;
        if (Math.hypot(other.x - ps.x, other.y - ps.y) < 1.7) count++;
      }
      proximityCount.set(ps.id, count);
    }
    for (const ps of snapshot.players) {
      let view = this.views.get(ps.id);
      if (!view) {
        view = this.createView(ps);
        this.views.set(ps.id, view);
      }
      this.applyView(view, ps, snapshot.selfId, partnerId, now, (proximityCount.get(ps.id) ?? 0) * 20);
    }

    for (const [id, view] of [...this.views]) {
      if (present.has(id)) continue;
      if (id === this.selfId) continue;
      view.root.destroy();
      this.views.delete(id);
      this.previousSkill.delete(id);
    }

    this.hud.updateSnapshot(snapshot);
    this.detectStageAndSkills(snapshot);
  }

  private detectStageAndSkills(snapshot: SnapshotMessage): void {
    const stage = snapshot.encounter?.stage ?? null;
    if (stage !== this.previousStage) {
      if (stage === "encounter") this.sfx.meow();
      else if (stage === "puff") this.sfx.puff();
      else if (stage === "quarrel" || stage === "battle") this.sfx.meow();
      this.previousStage = stage;
    }

    const seen = new Set<string>();
    for (const ps of snapshot.players) {
      seen.add(ps.id);
      const current = ps.skill?.type ?? null;
      const previous = this.previousSkill.get(ps.id) ?? null;
      if (current && current !== previous) {
        if (current === "haqi") this.sfx.hiss();
        else this.sfx.shout();
        if (ps.id !== this.selfId) {
          this.floating(
            ps.x,
            ps.y - 1,
            current === "haqi" ? "哈气!" : "老吴!",
            current === "haqi" ? "#bfefff" : "#ffd166",
            18,
            800
          );
        }
      }
      if (current) this.previousSkill.set(ps.id, current);
      else this.previousSkill.delete(ps.id);
    }
    for (const id of [...this.previousSkill.keys()]) {
      if (!seen.has(id)) this.previousSkill.delete(id);
    }
  }

  private onEvent(event: ServerEvent): void {
    const selfId = this.selfId;
    const at = (): { x: number; y: number } | null =>
      event.x !== undefined && event.y !== undefined ? { x: event.x, y: event.y } : null;

    switch (event.kind) {
      case "toast": {
        this.hud.addLocalEvent(event);
        break;
      }
      case "hit": {
        const pos = at();
        if (pos) {
          this.floating(
            pos.x,
            pos.y - 0.6,
            event.damage ? `-${event.damage}` : "啪！",
            event.heavy ? "#ffb4b4" : "#ffe08a",
            event.heavy ? 28 : 21,
            850
          );
        }
        this.sfx.hit(!!event.heavy);
        if (event.targetId === selfId) {
          this.cameras.main.shake(110, event.heavy ? 0.008 : 0.004);
        }
        break;
      }
      case "interrupt": {
        const pos = at();
        if (pos) {
          const text =
            event.from === selfId ? "打断成功 +15!" : event.targetId === selfId ? "被噎住!" : "打断!";
          this.floating(pos.x, pos.y - 0.8, text, "#9fe7ff", 25, 1100);
        }
        if (event.from === selfId || event.targetId === selfId) this.sfx.hit(false);
        break;
      }
      case "laowu_hit": {
        const pos = at();
        if (pos) {
          const text = event.targetId === selfId ? "懵了!" : "老吴命中!";
          this.floating(pos.x, pos.y - 0.8, text, "#ffd166", 25, 1000);
        }
        if (event.targetId === selfId) this.cameras.main.shake(140, 0.006);
        this.sfx.hit(true);
        break;
      }
      case "grapple_start": {
        const pos = at();
        if (pos) this.floating(pos.x, pos.y - 1.5, "缠斗!", "#ffb86b", 32, 1100);
        this.sfx.meow();
        this.cameras.main.shake(160, 0.005);
        break;
      }
      case "grapple_end": {
        const pos = at();
        const message =
          event.tie
            ? "平局！"
            : event.winnerId === selfId
              ? "缠斗胜利！"
              : event.loserId === selfId
                ? "缠斗失败…"
                : "缠斗结束";
        this.hud.log(message);
        if (pos) {
          this.floating(pos.x, pos.y - 1.5, message, event.tie ? "#ffffff" : "#ffd166", 28, 1400);
          if (event.damage && event.damage > 0) {
            this.floating(pos.x, pos.y - 2.3, `-${event.damage}`, "#ff9c9c", 26, 1200);
          }
        }
        if (event.tie) this.sfx.puff();
        else if (event.winnerId === selfId) this.sfx.win();
        else if (event.loserId === selfId) this.sfx.lose();
        if (event.damage && (event.winnerId === selfId || event.loserId === selfId)) {
          this.cameras.main.shake(160, 0.007);
        }
        break;
      }
      case "ko": {
        const pos = at();
        if (pos) this.floating(pos.x, pos.y - 1.2, "喵呜！", "#ff9c9c", 28, 1200);
        if (event.targetId === selfId) this.sfx.ko();
        break;
      }
      case "respawn": {
        const pos = at();
        if (pos) this.floating(pos.x, pos.y - 1.2, "喵！", "#baf7c4", 24, 900);
        if (event.targetId === selfId) this.sfx.respawn();
        break;
      }
      case "emote": {
        const pos = at();
        if (pos && event.text) {
          this.floating(pos.x, pos.y - 1.4, `💬 ${event.text}`, "#ffffff", 15, 1800);
        }
        if (event.from === selfId) this.sfx.emote();
        break;
      }
    }
  }

  // -------------------------------------------------------------------------
  // 玩家视图
  // -------------------------------------------------------------------------

  private colorFor(id: string): number {
    let hash = 0;
    for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) | 0;
    return CAT_COLORS[Math.abs(hash) % CAT_COLORS.length];
  }

  private createView(ps: PlayerSnapshot): PlayerView {
    const root = this.add.container(ps.x * PPM, ps.y * PPM).setDepth(20);
    const ring = this.add.graphics();
    const aura = this.add.graphics();
    const cat = this.add.image(0, 0, "catfight-cat").setOrigin(0.5).setScale(CAT_SCALE);
    cat.setTint(this.colorFor(ps.id));
    const bars = this.add.graphics();
    const nameText = this.add
      .text(0, -48, ps.name, {
        fontFamily: '"Microsoft YaHei", "Segoe UI", sans-serif',
        fontSize: "13px",
        color: "#ffffff",
        stroke: "#142018",
        strokeThickness: 3,
        align: "center"
      })
      .setOrigin(0.5);
    const statusText = this.add
      .text(0, 30, "", {
        fontFamily: '"Microsoft YaHei", "Segoe UI", sans-serif',
        fontSize: "12px",
        color: "#ffd166",
        stroke: "#142018",
        strokeThickness: 3,
        align: "center"
      })
      .setOrigin(0.5);

    root.add([ring, aura, cat, bars, nameText, statusText]);
    const view: PlayerView = {
      root,
      cat,
      ring,
      aura,
      bars,
      nameText,
      statusText,
      targetX: ps.x,
      targetY: ps.y,
      labelOffset: 0,
      ps
    };

    if (ps.id === this.selfId) {
      this.cameras.main.startFollow(root, true, 0.12, 0.12);
    }
    return view;
  }

  private applyView(
    view: PlayerView,
    ps: PlayerSnapshot,
    selfId: string,
    partnerId: string | null,
    _now: number,
    labelOffset: number
  ): void {
    view.ps = ps;
    view.targetX = ps.x;
    view.targetY = ps.y;
    view.labelOffset = labelOffset;

    view.nameText.setText(ps.name);
    view.nameText.y = -48 - labelOffset;
    view.bars.y = -labelOffset;
    view.statusText.y = 30 + labelOffset;

    // 炸毛膨胀：只缩放猫本体，名字/血条不跟着变大。
    const scale = CAT_SCALE * (ps.state === "puff" ? C.PUFF_SCALE : 1);
    view.cat.setScale(scale);
    view.cat.setAlpha(ps.dead || !ps.connected ? 0.38 : 1);

    // 光环
    view.ring.clear();
    if (ps.id === selfId) {
      view.ring.lineStyle(2, 0xffffff, 0.55);
      view.ring.strokeCircle(0, 8, 23);
    } else if (ps.id === partnerId) {
      view.ring.lineStyle(2, 0xffb86b, 0.8);
      view.ring.strokeCircle(0, 8, 23);
    }

    // 炸毛光环
    view.aura.clear();
    if (ps.state === "puff" && !ps.dead) {
      view.aura.lineStyle(2, 0xffe08a, 0.55);
      view.aura.strokeCircle(0, 0, 25);
      view.aura.lineStyle(2, 0xffe08a, 0.35);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        view.aura.lineBetween(
          Math.cos(a) * 25,
          Math.sin(a) * 25,
          Math.cos(a) * 33,
          Math.sin(a) * 33
        );
      }
    }

    // 血条/气势条
    view.bars.clear();
    const w = 48;
    const hp = clamp(ps.hp / C.HP_MAX, 0, 1);
    const qi = clamp(ps.qi / C.QI_MAX, 0, 1);
    view.bars.fillStyle(0x000000, 0.55);
    view.bars.fillRoundedRect(-w / 2, -34, w, 5, 2.5);
    view.bars.fillRoundedRect(-w / 2, -27, w, 4, 2);
    view.bars.fillStyle(0xff5c5c, 0.95);
    view.bars.fillRoundedRect(-w / 2, -34, w * hp, 5, 2.5);
    view.bars.fillStyle(0x62d2ff, 0.95);
    view.bars.fillRoundedRect(-w / 2, -27, w * qi, 4, 2);

    // 状态小字
    let status = "";
    let color = "#ffd166";
    if (!ps.connected) {
      status = "离线";
      color = "#c3c3c3";
    } else if (ps.dead) {
      status = "重生中";
      color = "#d0d0d0";
    } else if (ps.control) {
      status = CONTROL_TEXT[ps.control.type];
      color = ps.control.type === "daze" ? "#ffd166" : "#ffb0b0";
    } else if (ps.skill) {
      status = ps.skill.type === "haqi" ? "哈气!" : "老吴!";
      color = ps.skill.type === "haqi" ? "#bfefff" : "#ffd166";
    } else if (ps.state === "puff") {
      status = "炸毛!";
      color = "#ffe08a";
    } else if (ps.state === "grapple") {
      status = "缠斗!";
      color = "#ffb86b";
    } else if (ps.state === "exit") {
      status = "…";
      color = "#c3c3c3";
    } else if (ps.enhancedTier) {
      status = "蓄势!";
      color = "#ff9f7a";
    }
    view.statusText.setText(status);
    view.statusText.setColor(color);

    if (ps.state !== "grapple") {
      view.cat.setRotation(Math.atan2(ps.dirY, ps.dirX) + Math.PI / 2);
    }
  }

  // -------------------------------------------------------------------------
  // 每帧更新
  // -------------------------------------------------------------------------

  override update(_time: number, delta: number): void {
    const dtMs = Math.max(0, Math.min(100, delta));

    if (!this.net) return;
    const self = this.selfPs;
    const input = this.getInputVector();
    const canMove = self ? this.canLocalMove(self) : false;

    // 20Hz 发送移动意图（即使被锁定也发送，服务器会丢弃）
    this.moveAccumulator += dtMs;
    while (this.moveAccumulator >= C.TICK_MS) {
      this.moveAccumulator -= C.TICK_MS;
      this.net.move(input.x, input.y);
    }

    // 本地玩家预测
    if (self && canMove && (input.x !== 0 || input.y !== 0) && dtMs > 0) {
      const speed = self.state === "puff" ? C.PUFF_SPEED : C.BASE_SPEED;
      const dt = dtMs / 1000;
      this.localPos.x = clamp(this.localPos.x + input.x * speed * dt, 0, C.MAP_SIZE);
      this.localPos.y = clamp(this.localPos.y + input.y * speed * dt, 0, C.MAP_SIZE);
    }

    // 更新所有玩家位置与表现
    const smoothing = 1 - Math.exp(-dtMs / 70);
    for (const view of this.views.values()) {
      const ps = view.ps;
      if (ps.id === this.selfId) {
        view.root.setPosition(this.localPos.x * PPM, this.localPos.y * PPM);
      } else {
        const tx = view.targetX * PPM;
        const ty = view.targetY * PPM;
        const distance = Math.hypot(tx - view.root.x, ty - view.root.y);
        if (distance > 120) {
          view.root.setPosition(tx, ty);
        } else {
          view.root.x += (tx - view.root.x) * smoothing;
          view.root.y += (ty - view.root.y) * smoothing;
        }
      }
      if (ps.state === "grapple") {
        view.cat.rotation += (dtMs / 1000) * 9;
      }
      // 简单地按 y 排序，让靠下的猫盖住靠上的猫
      view.root.setDepth(20 + Math.round(view.root.y / 200));
    }

    // 瞄准线
    this.aimGraphics.clear();
    if (self && self.state === "battle" && !self.dead && !self.control) {
      const sx = this.localPos.x * PPM;
      const sy = this.localPos.y * PPM;
      const pointer = this.input.activePointer;
      const world = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
      const dx = world.x - sx;
      const dy = world.y - sy;
      const d = Math.hypot(dx, dy);
      if (d > 1) {
        const range = 2.5 * PPM;
        const len = Math.min(d, range);
        const ex = sx + (dx / d) * len;
        const ey = sy + (dy / d) * len;
        this.aimGraphics.lineStyle(2, 0xffd166, 0.55);
        this.aimGraphics.lineBetween(sx, sy, ex, ey);
        this.aimGraphics.fillStyle(0xffd166, 0.8);
        this.aimGraphics.fillCircle(ex, ey, 3);
        // 90° 扇形两条边（很淡）
        const base = Math.atan2(dy, dx);
        const half = (C.ATTACK_CONE_HALF_ANGLE_DEG * Math.PI) / 180;
        this.aimGraphics.lineStyle(1, 0xffd166, 0.14);
        for (const sign of [-1, 1]) {
          const a = base + sign * half;
          this.aimGraphics.lineBetween(sx, sy, sx + Math.cos(a) * 2.5 * PPM, sy + Math.sin(a) * 2.5 * PPM);
        }
      }
    }

    this.hud.updateTimers();
  }

  private getInputVector(): { x: number; y: number } {
    let x = 0;
    let y = 0;
    if (this.keysDown.has("KeyW") || this.keysDown.has("ArrowUp")) y -= 1;
    if (this.keysDown.has("KeyS") || this.keysDown.has("ArrowDown")) y += 1;
    if (this.keysDown.has("KeyA") || this.keysDown.has("ArrowLeft")) x -= 1;
    if (this.keysDown.has("KeyD") || this.keysDown.has("ArrowRight")) x += 1;
    const len = Math.hypot(x, y);
    if (len > 0) {
      x /= len;
      y /= len;
    }
    return { x, y };
  }

  private canLocalMove(self: PlayerSnapshot): boolean {
    if (self.dead || self.control) return false;
    if (self.attack || self.skill || self.detachEnd !== null) return false;
    return self.state === "explore" || self.state === "puff" || self.state === "battle";
  }

  private getAimDirection(): { x: number; y: number } {
    const self = this.selfPs;
    const sx = this.localPos.x * PPM;
    const sy = this.localPos.y * PPM;
    const pointer = this.input.activePointer;
    const world = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
    let dx = world.x - sx;
    let dy = world.y - sy;
    const len = Math.hypot(dx, dy);
    if (len < 0.5) {
      dx = self?.dirX ?? 0;
      dy = self?.dirY ?? 1;
    }
    const n = Math.hypot(dx, dy);
    if (n < 1e-6) return { x: 0, y: 1 };
    return { x: dx / n, y: dy / n };
  }

  // -------------------------------------------------------------------------
  // 输入
  // -------------------------------------------------------------------------

  private onKeyDown(event: KeyboardEvent): void {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target as HTMLElement | null;
    if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
    const code = event.code;

    if (this.isMovementKey(code)) {
      this.keysDown.add(code);
      event.preventDefault();
      return;
    }
    if (event.repeat) return;
    if (!this.selfPs) return;

    let handled = true;
    switch (code) {
      case "KeyE":
        this.performAction("primary");
        break;
      case "KeyR":
        this.performAction("leave");
        break;
      case "KeyJ": {
        const state = this.selfPs.state;
        if (state === "grapple") this.performAction("grappleClick");
        else if (state === "quarrel") this.performAction("nei");
        else if (state === "battle") this.performAction("light");
        break;
      }
      case "KeyK": {
        const state = this.selfPs.state;
        if (state === "quarrel") this.performAction("haqi");
        else if (state === "battle") this.performAction("heavy");
        break;
      }
      case "KeyL":
        if (this.selfPs.state === "quarrel") this.performAction("laowu");
        break;
      case "Digit1":
        this.performAction("enh30");
        break;
      case "Digit2":
        this.performAction("enh60");
        break;
      case "Digit3":
        this.performAction("enh90");
        break;
      case "Space":
        if (this.selfPs.state === "grapple") this.performAction("grappleClick");
        break;
      case "KeyX":
        this.performAction("emote");
        break;
      case "KeyM":
        this.performAction("mute");
        break;
      default:
        handled = false;
    }
    if (handled) event.preventDefault();
  }

  private onKeyUp(event: KeyboardEvent): void {
    if (this.isMovementKey(event.code)) {
      this.keysDown.delete(event.code);
      event.preventDefault();
    }
  }

  private isMovementKey(code: string): boolean {
    return (
      code === "KeyW" ||
      code === "KeyA" ||
      code === "KeyS" ||
      code === "KeyD" ||
      code === "ArrowUp" ||
      code === "ArrowDown" ||
      code === "ArrowLeft" ||
      code === "ArrowRight"
    );
  }

  private onPointerDown(pointer: Phaser.Input.Pointer): void {
    const self = this.selfPs;
    if (!self || self.dead || self.control) return;
    if (self.state === "grapple") {
      if (pointer.leftButtonDown()) this.performAction("grappleClick");
      return;
    }
    if (self.state === "battle") {
      const dir = this.getAimDirection();
      if (pointer.rightButtonDown()) this.performActionWithDir("heavy", dir);
      else if (pointer.leftButtonDown()) this.performActionWithDir("light", dir);
    }
  }

  private performActionWithDir(type: AttackType, dir: { x: number; y: number }): void {
    const self = this.selfPs;
    if (!self || self.state !== "battle") return;
    if (self.dead || self.control || self.attack || self.skill || self.detachEnd !== null) return;
    const now = this.net.serverNow();
    if (now < self.cooldowns[type]) return;
    this.net.attack(type, dir.x, dir.y);
  }

  // -------------------------------------------------------------------------
  // 动作分发
  // -------------------------------------------------------------------------

  private performAction(action: ActionName): void {
    if (action === "mute") {
      this.sfx.setMuted(!this.sfx.muted);
      this.hud.setMutedLabel(this.sfx.muted);
      return;
    }
    const self = this.selfPs;
    if (!self) return;
    if (self.dead || self.control) return;

    const state = self.state;
    const now = this.net.serverNow();
    const skillLocked = self.skill !== null;
    const actionLocked = self.attack !== null || self.skill !== null || self.detachEnd !== null;
    const enhanceLocked = actionLocked || self.enhancedTier !== 0;

    switch (action) {
      case "primary": {
        this.performPrimary();
        break;
      }
      case "leave": {
        if (state === "battle") this.net.detach();
        else if (state === "encounter" || state === "puff" || state === "quarrel") {
          this.net.leaveEncounter();
        }
        break;
      }
      case "nei": {
        if (state === "quarrel" && !skillLocked) {
          this.net.neiTap();
          this.sfx.click();
        }
        break;
      }
      case "haqi": {
        if (state === "quarrel" && !skillLocked && now >= self.cooldowns.haqi) this.net.haqi();
        break;
      }
      case "laowu": {
        if (state === "quarrel" && !skillLocked && now >= self.cooldowns.laowu) this.net.laowu();
        break;
      }
      case "light":
      case "heavy": {
        if (state !== "battle") break;
        const dir = this.getAimDirection();
        this.performActionWithDir(action, dir);
        break;
      }
      case "enh30":
      case "enh60":
      case "enh90": {
        const tier = action === "enh30" ? 30 : action === "enh60" ? 60 : 90;
        if (state !== "quarrel" && state !== "battle") break;
        if (enhanceLocked || self.qi < tier) break;
        this.net.enhance(tier);
        this.sfx.click();
        break;
      }
      case "detach": {
        if (state === "battle" && !actionLocked) this.net.detach();
        break;
      }
      case "grappleClick": {
        if (state === "grapple") {
          this.net.grappleClick();
          this.sfx.click();
        }
        break;
      }
      case "emote": {
        if (state !== "grapple" && state !== "exit") {
          const lines = ["喵～", "喵？", "嗷呜！", "（舔爪）", "来打架呀！"];
          this.net.emote(lines[Math.floor(Math.random() * lines.length)]);
        }
        break;
      }
    }
  }

  private performPrimary(): void {
    const self = this.selfPs;
    if (!self || self.dead || self.control) return;
    const enc = this.encounter;
    if (!enc) {
      if (self.state === "explore") {
        const targetId = this.hud.getNearestTargetId();
        if (targetId) {
          this.net.interact(targetId);
          this.sfx.meow();
        }
      }
      return;
    }
    switch (enc.stage) {
      case "encounter":
        if (!self.isInitiator && !self.encounterConfirm) this.net.respondEncounter(true);
        break;
      case "puff":
        if (!self.readyQuarrel) this.net.scareConfirm();
        break;
      case "quarrel":
        if (!self.readyBattle) this.net.battleConfirm();
        break;
      default:
        break;
    }
  }

  // -------------------------------------------------------------------------
  // 浮动文字
  // -------------------------------------------------------------------------

  private floating(
    x: number,
    y: number,
    text: string,
    color = "#ffffff",
    size = 20,
    duration = 1000
  ): void {
    const label = this.add
      .text(x * PPM, y * PPM, text, {
        fontFamily: '"Microsoft YaHei", "Segoe UI", sans-serif',
        fontSize: `${size}px`,
        color,
        stroke: "#152218",
        strokeThickness: 4,
        fontStyle: "bold"
      })
      .setOrigin(0.5)
      .setDepth(200);
    this.tweens.add({
      targets: label,
      y: label.y - 38,
      alpha: 0,
      duration,
      ease: "Cubic.easeOut",
      onComplete: () => label.destroy()
    });
  }
}
