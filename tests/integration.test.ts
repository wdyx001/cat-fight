import { afterAll, beforeAll, expect, it } from "vitest";
import net from "node:net";
import path from "node:path";
import { Client, type Room } from "colyseus.js";
import { startGameServer, stopGameServer, type StartedGameServer } from "../server/gameServer";
import {
  ROOM_NAME,
  type ClientMessageMap,
  type ClientMessageName,
  type ServerEvent,
  type SnapshotMessage
} from "../shared/protocol";

let started: StartedGameServer;
let endpoint = "";
const rooms: Room[] = [];
const clientObjects: Client[] = [];

const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));

function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.once("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const address = srv.address();
      const port = typeof address === "object" && address !== null ? address.port : 0;
      srv.close(() => resolve(port));
    });
  });
}

class TestClient {
  room: Room;
  snapshot: SnapshotMessage | null = null;
  events: ServerEvent[] = [];
  private seqByChannel = new Map<string, number>();

  constructor(room: Room) {
    this.room = room;
    this.attachRoom(room);
  }

  attachRoom(room: Room): void {
    this.room = room;
    rooms.push(room);
    room.onMessage("snapshot", (snapshot: SnapshotMessage) => {
      this.snapshot = snapshot;
    });
    room.onMessage("event", (event: ServerEvent) => {
      this.events.push(event);
    });
  }

  get id(): string {
    return this.room.sessionId;
  }

  send<K extends ClientMessageName>(type: K, payload: Omit<ClientMessageMap[K], "seq">): void {
    const seq = (this.seqByChannel.get(type) ?? 0) + 1;
    this.seqByChannel.set(type, seq);
    this.room.send(type, { ...payload, seq });
  }

  self() {
    if (!this.snapshot) return undefined;
    return this.snapshot.players.find((p) => p.id === this.snapshot!.selfId);
  }

  opponent() {
    if (!this.snapshot) return undefined;
    return this.snapshot.players.find((p) => p.id !== this.snapshot!.selfId);
  }

  async waitFor(predicate: (snapshot: SnapshotMessage | null) => boolean, timeoutMs = 4000): Promise<SnapshotMessage> {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      if (predicate(this.snapshot)) return this.snapshot!;
      await sleep(25);
    }
    throw new Error(`timeout waiting for condition; last snapshot: ${JSON.stringify(this.snapshot)}`);
  }
}

let a: TestClient;
let b: TestClient;

beforeAll(async () => {
  const port = await freePort();
  started = await startGameServer(port, "127.0.0.1", path.resolve("dist/client"));
  endpoint = `ws://127.0.0.1:${port}`;

  const clientA = new Client(endpoint);
  const clientB = new Client(endpoint);
  clientObjects.push(clientA, clientB);
  const roomA = await clientA.joinOrCreate(ROOM_NAME, { name: "集成A" });
  const roomB = await clientB.joinOrCreate(ROOM_NAME, { name: "集成B" });
  a = new TestClient(roomA);
  b = new TestClient(roomB);
  expect(roomA.roomId).toBe(roomB.roomId);
  await Promise.all([
    a.waitFor((s) => !!s && s.players.length === 2),
    b.waitFor((s) => !!s && s.players.length === 2)
  ]);
}, 30000);

afterAll(async () => {
  for (const room of rooms) {
    try {
      if (room.connection.isOpen) await room.leave();
    } catch {
      // ignore
    }
  }
  await sleep(150);
  await stopGameServer(started);
}, 30000);

it("WebSocket 全流程：相遇 → 对峙 → 吵架（内个/哈气）→ 战斗 → 缠斗", async () => {
  // 先确认两个客户端都收到两个玩家（出生点都在 60m AOI 内）
  expect(a.snapshot!.players.length).toBe(2);
  expect(b.snapshot!.players.length).toBe(2);

  // 1) 相互走近到 2m 内
  for (let i = 0; i < 100; i++) {
    const pa = a.self();
    const pb = a.opponent();
    if (!pa || !pb) {
      await sleep(50);
      continue;
    }
    const d = Math.hypot(pb.x - pa.x, pb.y - pa.y);
    if (d <= 2.0) break;
    const nx = (pb.x - pa.x) / d;
    const ny = (pb.y - pa.y) / d;
    a.send("moveInput", { x: nx, y: ny });
    b.send("moveInput", { x: -nx, y: -ny });
    await sleep(50);
  }
  a.send("moveInput", { x: 0, y: 0 });
  b.send("moveInput", { x: 0, y: 0 });
  const before = a.self()!;
  const beforeOpp = a.opponent()!;
  expect(Math.hypot(beforeOpp.x - before.x, beforeOpp.y - before.y)).toBeLessThanOrEqual(
    // 50ms 一个移动 tick，允许一点余量
    2.6
  );

  // 2) 相遇
  a.send("encounterReq", { targetId: b.id });
  await a.waitFor((s) => s?.encounter?.stage === "encounter");
  await b.waitFor((s) => s?.encounter?.stage === "encounter");
  const encId = a.snapshot!.encounter!.id;
  b.send("encounterRes", { encounterId: encId, accept: true });
  await a.waitFor((s) => s?.encounter?.stage === "puff");
  await b.waitFor((s) => s?.encounter?.stage === "puff");

  // 3) 开吵 → 吵架
  a.send("scareConfirm", { encounterId: encId });
  b.send("scareConfirm", { encounterId: encId });
  await a.waitFor((s) => s?.encounter?.stage === "quarrel");
  await b.waitFor((s) => s?.encounter?.stage === "quarrel");

  // 4) A 内个 ×3；B 立刻哈气
  for (let i = 0; i < 3; i++) {
    a.send("neiTap", {});
    if (i < 2) await sleep(140);
  }
  const qiBefore = a.self()!.qi;
  b.send("haqi", {});
  // 在哈气 150ms 前摇期间再补一次内个，确保命中时连段仍在进行中（避免测试计时抖动）。
  await sleep(80);
  a.send("neiTap", {});
  await a.waitFor((s) => s?.players.find((p) => p.id === a.id)?.control?.type === "choke", 2000);
  await b.waitFor((s) => (s?.players.find((p) => p.id === b.id)?.qi ?? 0) >= 15, 2000);
  const choked = a.self()!;
  expect(choked.comboCount).toBe(0);
  expect(choked.control!.type).toBe("choke");
  expect(b.self()!.qi).toBeGreaterThan(0);
  void qiBefore;

  // 5) 等噎住结束，双方确认开打
  await a.waitFor((s) => !s?.players.find((p) => p.id === a.id)?.control, 2500);
  b.send("battleConfirm", { encounterId: encId });
  a.send("battleConfirm", { encounterId: encId });
  await a.waitFor((s) => s?.encounter?.stage === "battle");
  await b.waitFor((s) => s?.encounter?.stage === "battle");

  // 6) 同时轻拍：必须落在 200ms 窗口内，并立即被服务器取消伤害、进入缠斗
  const pa = a.self()!;
  const pb = a.opponent()!;
  const dx = pb.x - pa.x;
  const dy = pb.y - pa.y;
  const len = Math.hypot(dx, dy);
  const t = Date.now();
  a.send("attack", { type: "light", dirX: dx / len, dirY: dy / len, clientTime: t });
  b.send("attack", { type: "light", dirX: -dx / len, dirY: -dy / len, clientTime: Date.now() });
  await a.waitFor((s) => s?.encounter?.stage === "grapple", 2000);
  await b.waitFor((s) => s?.encounter?.stage === "grapple", 2000);
  const grappleSnap = a.snapshot!.encounter!.grapple!;
  expect(grappleSnap.cap).toBe(37);
  expect(a.self()!.hp).toBe(100);
  expect(b.self()!.hp).toBe(100);
  expect(a.self()!.attack).toBeNull();
  expect(b.self()!.attack).toBeNull();

  // 7) 连点：A 多 B 少，80ms 最小间隔在真实 WebSocket 上也成立
  const gid = grappleSnap.id;
  for (let i = 0; i < 10; i++) {
    a.send("grappleClick", { grappleId: gid, clientTime: Date.now() });
    if (i % 2 === 0) b.send("grappleClick", { grappleId: gid, clientTime: Date.now() });
    await sleep(100);
  }
  // 立刻再发一次 A 的“过快”点击：不应在 80ms 内被计入
  a.send("grappleClick", { grappleId: gid, clientTime: Date.now() });

  await a.waitFor((s) => s?.encounter === null, 4500);
  await b.waitFor((s) => s?.encounter === null, 4500);
  const aEnd = a.self()!;
  const bEnd = b.self()!;
  expect(aEnd.hp).toBe(100);
  expect(bEnd.hp).toBeLessThan(100);
  // 败者硬直：可能在退出过渡中，也可能是已到期的空控制
  expect(["grapple_stun", undefined]).toContain(bEnd.control?.type);
  expect(aEnd.control).toBeNull();
  // 事件里应能看到打断成功与缠斗结算
  expect(a.events.some((e) => e.kind === "interrupt")).toBe(true);
  expect(a.events.some((e) => e.kind === "grapple_start")).toBe(true);
  expect(a.events.some((e) => e.kind === "grapple_end")).toBe(true);

  // 让截图/清理前房间状态稳定
  await sleep(300);
  await a.waitFor((s) => s?.players.find((p) => p.id === a.id)?.state === "explore", 2000);
}, 30000);

it("非主动断线后重连：保留同一个玩家与状态，双方重新看到对方", async () => {
  const oldId = a.id;
  const token = a.room.reconnectionToken;
  const client = new Client(endpoint);
  clientObjects.push(client);

  // 模拟网络断开（不是 leave() 的主动离开）
  a.room.connection.close();
  await sleep(400);

  await b.waitFor((s) => s?.players.find((p) => p.id === oldId)?.connected === false, 2000);
  expect(b.snapshot!.players.find((p) => p.id === oldId)?.connected).toBe(false);

  const newRoom = await client.reconnect(token);
  a.attachRoom(newRoom);
  expect(a.id).toBe(oldId);
  await a.waitFor((s) => !!s && s.players.some((p) => p.id === oldId), 3000);
  await b.waitFor((s) => s?.players.find((p) => p.id === oldId)?.connected === true, 3000);
  expect(a.snapshot!.selfId).toBe(oldId);
  expect(b.snapshot!.players.some((p) => p.id === oldId && p.connected)).toBe(true);
}, 20000);

it("序列号重放与分通道限流：重复 seq 被忽略，瞬时 emotes 洪泛被限制", async () => {
  // 清空之前的 emote 事件计数
  a.events = a.events.filter((e) => e.kind !== "emote");

  // 50 个瞬时 emote：服务端 emote 通道限额 20/s，不能被全部放行
  for (let i = 1; i <= 50; i++) {
    a.room.send("emote", { seq: i, text: "flood" });
  }
  await sleep(500);
  const floodCount = a.events.filter((e) => e.kind === "emote").length;
  expect(floodCount).toBeGreaterThan(0);
  expect(floodCount).toBeLessThanOrEqual(20);

  // 等 1 秒限流窗口清空
  await sleep(1100);
  a.events = a.events.filter((e) => e.kind !== "emote");

  // 同一 seq 发两次：第二次应被拒绝
  a.room.send("emote", { seq: 1000, text: "dup" });
  await sleep(200);
  const firstCount = a.events.filter((e) => e.kind === "emote" && e.text === "dup").length;
  expect(firstCount).toBe(1);
  a.room.send("emote", { seq: 1000, text: "dup" });
  await sleep(250);
  const secondCount = a.events.filter((e) => e.kind === "emote" && e.text === "dup").length;
  expect(secondCount).toBe(1);
}, 15000);
