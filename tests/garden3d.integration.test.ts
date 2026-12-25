import { afterAll, beforeAll, expect, it } from "vitest";
import net from "node:net";
import path from "node:path";
import { Client, type Room } from "colyseus.js";
import { startGameServer, stopGameServer, type StartedGameServer } from "../server/gameServer";
import {
  GARDEN3D_ROOM_NAME,
  type Garden3DEvent,
  type Garden3DSnapshot,
  type NetAppearance,
  type NetPlayerSnapshot
} from "../shared/garden3d";

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

let started: StartedGameServer;
let endpoint = "";
const rooms: Room[] = [];
const clients: Client[] = [];

function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.once("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const addr = srv.address();
      const port = typeof addr === "object" && addr !== null ? addr.port : 0;
      srv.close(() => resolve(port));
    });
  });
}

const appearance: NetAppearance = {
  fur: "#e89a52",
  pattern: "tabby",
  eye: "#e8b53f",
  accessory: "collar",
  size: 1,
  tail: "long",
  ears: "normal"
};

class GardenTestClient {
  snapshot: Garden3DSnapshot | null = null;
  events: Garden3DEvent[] = [];

  constructor(readonly room: Room) {
    rooms.push(room);
    room.onMessage("snapshot", (snap: Garden3DSnapshot) => {
      this.snapshot = snap;
    });
    room.onMessage("event", (event: Garden3DEvent) => {
      this.events.push(event);
      if (this.events.length > 200) this.events.shift();
    });
  }

  get id(): string {
    return this.room.sessionId;
  }

  self(): NetPlayerSnapshot | undefined {
    return this.snapshot?.players.find((p) => p.id === this.id);
  }

  other(): NetPlayerSnapshot | undefined {
    return this.snapshot?.players.find((p) => p.id !== this.id);
  }

  move(x: number, z: number, yaw: number, moving = false): void {
    this.room.send("move", { x, z, yaw, moving, title: "集成联机猫" });
  }

  action(action: "q" | "c" | "g" | "x"): void {
    this.room.send("action", { action });
  }

  f(down: boolean): void {
    this.room.send("f", { down });
  }

  t(down: boolean): void {
    this.room.send("t", { down });
  }

  async waitFor(predicate: (c: this) => boolean, timeoutMs = 5000, label = ""): Promise<void> {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      if (predicate(this)) return;
      await sleep(20);
    }
    throw new Error(`timeout waiting for ${label}; self=${JSON.stringify(this.self())}; battle=${JSON.stringify(this.snapshot?.battle)}`);
  }
}

async function createPair(nameA = "联机A", nameB = "联机B"): Promise<{ a: GardenTestClient; b: GardenTestClient }> {
  const clientA = new Client(endpoint);
  const clientB = new Client(endpoint);
  clients.push(clientA, clientB);
  const roomA = await clientA.create(GARDEN3D_ROOM_NAME, { name: nameA, title: "测试称号", appearance });
  const roomB = await clientB.joinById(roomA.roomId, { name: nameB, title: "测试称号", appearance });
  const a = new GardenTestClient(roomA);
  const b = new GardenTestClient(roomB);
  await Promise.all([
    a.waitFor((c) => !!c.snapshot && c.snapshot.players.length === 2, 5000, "A sees 2 players"),
    b.waitFor((c) => !!c.snapshot && c.snapshot.players.length === 2, 5000, "B sees 2 players")
  ]);
  return { a, b };
}

async function faceOff(a: GardenTestClient, b: GardenTestClient): Promise<void> {
  // 两个客户端都被服务器摆到出生点附近；先把它们挪到 (0, 35.2) 与 (0, 37.8) 互相对视。
  a.move(0, 35.2, 0);
  b.move(0, 37.8, Math.PI);
  await a.waitFor((c) => c.self()?.state === "battle", 4000, "A battle");
  await b.waitFor((c) => c.self()?.state === "battle", 4000, "B battle");
}

beforeAll(async () => {
  const port = await freePort();
  started = await startGameServer(port, "127.0.0.1", path.resolve("dist/client"));
  endpoint = `ws://127.0.0.1:${port}`;
}, 30000);

afterAll(async () => {
  for (const room of rooms) {
    try {
      if (room.connection.isOpen) await room.leave();
    } catch {
      // ignore
    }
  }
  await sleep(120);
  await stopGameServer(started);
}, 30000);

it("garden3d：加入房间、同步外观与位置、服务器判定 1 秒对视开战", async () => {
  const { a, b } = await createPair("橘座", "奶牛");
  const self = a.self()!;
  expect(self.name).toBe("橘座");
  expect(self.appearance?.fur).toBe("#e89a52");
  expect(self.hp).toBe(105);
  expect(a.other()?.name).toBe("奶牛");
  expect(a.snapshot!.room.players).toBe(2);

  // 移动同步（单条 move 的步长有上限 3.2m，出生点随机，这里相对当前位置走一小步并背对视线的方向）。
  const aStart = a.self()!;
  const moveX = aStart.x >= 0 ? aStart.x - 1.2 : aStart.x + 1.2;
  const moveZ = aStart.z - 1.0;
  a.move(moveX, moveZ, -Math.PI / 2);
  await b.waitFor((c) => {
    const p = c.other();
    return !!p && Math.abs(p.x - moveX) < 0.05 && Math.abs(p.z - moveZ) < 0.05;
  }, 2000, "B sees A move");

  // 互相对视 1 秒 → 开战。
  await faceOff(a, b);
  expect(a.snapshot!.battle).not.toBeNull();
  expect(b.snapshot!.battle).not.toBeNull();
  expect(a.self()?.opponentId).toBe(b.id);
  expect(a.events.some((e) => e.kind === "battle_start")).toBe(true);
  // 开战时服务器把两只猫摆到面对面的 2.7m。
  const pa = a.self()!;
  const pb = b.self()!;
  expect(Math.hypot(pa.x - pb.x, pa.z - pb.z)).toBeGreaterThan(2.3);
  expect(Math.hypot(pa.x - pb.x, pa.z - pb.z)).toBeLessThan(3.1);

  // 背对背站着不触发开战（另一对客户端）。
  const pair2 = await createPair("背对A", "背对B");
  pair2.a.move(0, 35.2, Math.PI);
  pair2.b.move(0, 37.8, 0);
  await sleep(1400);
  expect(pair2.a.self()?.state).toBe("explore");
  expect(pair2.b.self()?.state).toBe("explore");
}, 20000);

it("garden3d：服务器权威猫猫斗（老吴/轻拍/哈气打断/重拍/缠斗/逃跑）", async () => {
  const { a, b } = await createPair("斗士A", "斗士B");
  await faceOff(a, b);

  // Q 老吴：0.45s 读条 → 士气 +7。
  a.action("q");
  await a.waitFor((c) => c.self()?.action?.type === "q", 1500, "A casting q");
  await a.waitFor((c) => c.self()?.action === null && c.self()?.morale === 7, 2000, "A morale 7");
  expect(b.self()?.morale).toBe(0);

  // 轻拍：短按 F（<420ms）→ 敌人掉血（士气 7 → 下爪伤害 6）。
  a.f(true);
  await sleep(70);
  a.f(false);
  await b.waitFor((c) => (c.self()?.hp ?? 105) < 105, 2000, "B hit by light");
  expect(b.self()?.hp).toBe(99);

  // B 读条「内个」，A 立刻按 X 哈气 → 打断、A 获得重拍窗口。
  await b.waitFor((c) => (c.self()?.stagger ?? 0) <= 0, 1500, "B recover from hit stagger");
  b.action("c");
  await b.waitFor((c) => c.self()?.action?.type === "c", 1500, "B casting c");
  await a.waitFor((c) => c.self()?.action === null, 1500, "A light recovery finished");
  a.action("x");
  await a.waitFor((c) => (c.self()?.counterReady ?? 0) > 0, 1500, "A counter ready");
  expect(b.self()?.action).toBeNull();
  expect(b.self()?.stagger ?? 0).toBeGreaterThan(0.3);
  expect(a.events.some((e) => e.kind === "haha")).toBe(true);

  // 等 A 的哈气动作结束，重拍（heavy）命中：轻拍后士气 7-10=0，哈气 +6 → 6；
  // 下爪 6 → 重拍 round(6*1.45+2) = 11；命中后再扣 18 → 0。
  await a.waitFor((c) => c.self()?.action === null, 1500, "A haha finished");
  const hpBeforeHeavy = b.self()!.hp;
  a.f(true);
  await sleep(70);
  a.f(false);
  await b.waitFor((c) => (c.self()?.hp ?? 999) < hpBeforeHeavy, 2000, "B hit by heavy");
  expect(hpBeforeHeavy - b.self()!.hp).toBe(11);

  // 长按 F 0.65s → 缠斗；只计有效点击（≥80ms 间隔、上限 37）。
  await sleep(1300);
  a.f(true);
  await a.waitFor((c) => c.snapshot?.battle?.grapple !== null && c.snapshot?.battle?.grapple !== undefined, 2500, "grapple started");
  a.f(false);
  // 瞬时狂点 20 次最多只算 1 次（80ms 限频）。
  const beforeClicks = a.snapshot!.battle!.grapple!.aClicks;
  for (let i = 0; i < 20; i++) a.f(true);
  await sleep(120);
  const afterClicks = a.snapshot!.battle!.grapple!.aClicks;
  expect(afterClicks - beforeClicks).toBeLessThanOrEqual(1);
  // 等 1 秒让频控窗口过去，再以有效节奏连点：A 比 B 多。
  await sleep(1050);
  for (let i = 0; i < 8; i++) {
    a.f(false);
    await sleep(20);
    a.f(true);
    await sleep(100);
  }
  a.f(false);
  for (let i = 0; i < 2; i++) {
    b.f(false);
    await sleep(20);
    b.f(true);
    await sleep(110);
  }
  b.f(false);
  await a.waitFor((c) => c.snapshot?.battle?.grapple === null, 4000, "grapple resolved");
  const grappleEnd = a.events.find((e) => e.kind === "grapple_end");
  expect(grappleEnd).toBeTruthy();
  expect(grappleEnd?.winnerId).toBe(a.id);
  expect(a.events.filter((e) => e.kind === "haha").length).toBeGreaterThanOrEqual(1);

  // 长按 T 1.5s 逃跑（等 B 的缠斗硬直结束）。
  await b.waitFor((c) => (c.self()?.stagger ?? 0) <= 0, 3000, "B stagger ended");
  await a.waitFor((c) => c.self()?.action === null && (c.self()?.stagger ?? 0) <= 0, 2000, "A ready");
  const battleEndBefore = a.events.filter((e) => e.kind === "battle_end").length;
  b.t(true);
  await a.waitFor((c) => c.events.filter((e) => e.kind === "battle_end").length > 0, 3000, "battle_end event");
  b.t(false);
  const end = a.events.filter((e) => e.kind === "battle_end")[battleEndBefore];
  expect(end.winnerId).toBe(a.id);
  expect(end.loserId).toBe(b.id);
  expect(end.outcome).toBe("escape");
  await Promise.all([
    a.waitFor((c) => c.self()?.state === "explore" && c.snapshot?.battle === null, 2000, "A explore"),
    b.waitFor((c) => c.self()?.state === "explore" && c.snapshot?.battle === null, 2000, "B explore")
  ]);
  expect(a.self()?.hp).toBe(105);
  expect(b.self()?.hp).toBe(105);
}, 30000);

it("garden3d：战斗中断线，对手直接判胜并回到探索；离开后人数减少", async () => {
  const { a, b } = await createPair("留下A", "掉线B");
  await faceOff(a, b);
  await b.room.leave();
  await a.waitFor((c) => c.events.some((e) => e.kind === "battle_end" && (e.outcome === "win" || e.outcome === "escape")), 3000, "battle_end on leave");
  await a.waitFor((c) => c.self()?.state === "explore" && c.snapshot?.battle === null, 2000, "A explore after disconnect");
  expect(a.self()?.opponentId).toBeNull();
  await a.waitFor((c) => (c.snapshot?.players.length ?? 0) === 1, 2000, "only A left");
}, 20000);
