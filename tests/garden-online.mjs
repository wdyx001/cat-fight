/**
 * 3D《幸福花园》联机模式浏览器验收（需要先 npm run build && npm start 或 dev:server + dev:client）：
 * - 两个独立浏览器上下文都从「🌐 联机猫猫斗」进入同一个 garden3d 房间；
 * - 互相看到对方的猫、名牌与联机角标；
 * - 服务器判定 1 秒对视自动开战；
 * - Q 老吴、F 轻拍、哈气打断 + 重拍、长按 T 逃跑 全链路走服务器；
 * - 断线后对方离开房间、远端模型被清理；
 * - 开始界面的 AI 难度选择（轻松 / 标准 / 困难）。
 *
 * 默认打开 http://127.0.0.1:2567/garden.html（生产服务器同时托管页面与 WebSocket）。
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const PAGE_URL = process.env.GARDEN_URL ?? "http://127.0.0.1:2567/garden.html";
const EDGE_CANDIDATES = [
  process.env.EDGE_PATH,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
].filter(Boolean);
const executablePath = EDGE_CANDIDATES.find((candidate) => candidate && fs.existsSync(candidate));
if (!executablePath) {
  console.error("找不到 Edge/Chrome。请设置 EDGE_PATH 后重试。");
  process.exit(2);
}

const artifacts = path.resolve(process.cwd(), "artifacts");
fs.mkdirSync(artifacts, { recursive: true });
const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ["--ignore-gpu-blocklist", "--enable-webgl", "--disable-dev-shm-usage"]
});

const errors = [];
const results = [];
function check(name, ok, detail = "") {
  results.push({ name, ok: Boolean(ok), detail });
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
}
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function openPlayer(name, appearance) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`[${name}] console.error: ${message.text()}`);
  });
  page.on("pageerror", (error) => errors.push(`[${name}] pageerror: ${error.message}`));
  await page.goto(PAGE_URL, { waitUntil: "networkidle" });
  await page.waitForFunction(() => Boolean(window.__garden));
  await page.evaluate(({ name, appearance }) => {
    // 固定猫名与外观，方便断言另一边看到的是谁。
    const input = document.getElementById("cat-name");
    input.value = name;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    window.localStorage.setItem("catfight-garden-appearance-v1", JSON.stringify({ ...appearance, name }));
  }, { name, appearance });
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForFunction(() => Boolean(window.__garden));
  return { context, page, name };
}

async function waitFor(page, fn, arg, timeout = 8000, label = "") {
  try {
    await page.waitForFunction(fn, arg, { timeout, polling: 40 });
    return true;
  } catch {
    const state = await page.evaluate(() => {
      const g = window.__garden?.game;
      if (!g) return null;
      return { state: g.state, online: g.online, netBattle: g.netBattle, net: g.debugGetNetState?.() };
    }).catch(() => null);
    throw new Error(`timeout: ${label}; ${JSON.stringify(state)}`);
  }
}

try {
  const A = await openPlayer("联机阿橘", { fur: "#e89a52", pattern: "tabby", eye: "#e8b53f", accessory: "collar", size: 1, tail: "long", ears: "normal" });
  const B = await openPlayer("联机奶牛", { fur: "#f7f1e7", pattern: "cow", eye: "#66a9e8", accessory: "none", size: 1, tail: "long", ears: "normal" });

  // 0) AI 难度选择（开始界面，不影响 #customize-options 的 7 组捏脸）。
  const diff = await A.page.evaluate(() => {
    const chips = [...document.querySelectorAll("#difficulty-options .difficulty-chip")];
    return { count: chips.length, active: chips.find((c) => c.classList.contains("is-active"))?.textContent, labels: chips.map((c) => c.textContent) };
  });
  check("开始界面有 3 档 AI 难度且默认标准", diff.count === 3 && diff.active === "标准", JSON.stringify(diff));
  await A.page.locator('#difficulty-options [data-difficulty="hard"]').click();
  const diffHard = await A.page.evaluate(() => ({
    game: window.__garden.game.aiDifficulty,
    stored: window.localStorage.getItem("catfight-garden-difficulty-v1")
  }));
  check("切换困难档会更新 AI 难度并存档", diffHard.game === "hard" && diffHard.stored === "hard", JSON.stringify(diffHard));
  await A.page.locator('#difficulty-options [data-difficulty="normal"]').click();
  await A.page.screenshot({ path: path.join(artifacts, "garden-v03-start.png") });

  // 1) A 点「创建联机房间」→ 拿到 5 位房间码；B 输入房间码点「加入房间」。
  await A.page.locator("#start-online-btn").click();
  await waitFor(A.page, () => window.__garden.game.online === true && window.__garden.game.started === true, null, 10000, "A online");
  await waitFor(A.page, () => window.__garden.game.debugGetNetState().selfNet !== null, null, 8000, "A first snapshot");
  await waitFor(A.page, () => !document.getElementById("room-code").classList.contains("hidden"), null, 8000, "A room code");
  const roomCode = await A.page.evaluate(() => document.getElementById("room-code-text").textContent.trim());
  check("创建房间后 HUD 显示 5 位房间码", /^[A-Z0-9]{5}$/.test(roomCode), roomCode);
  await B.page.locator("#room-code-input").fill(roomCode);
  await B.page.locator("#join-room-btn").click();
  await waitFor(B.page, () => window.__garden.game.online === true && window.__garden.game.started === true, null, 10000, "B online");
  await waitFor(A.page, () => window.__garden.game.debugGetNetState().remotes.length >= 1, null, 8000, "A sees remote");
  await waitFor(B.page, () => window.__garden.game.debugGetNetState().remotes.length >= 1, null, 8000, "B sees remote");
  const roomCodes = await Promise.all([
    A.page.evaluate(() => document.getElementById("room-code-text").textContent.trim()),
    B.page.evaluate(() => document.getElementById("room-code-text").textContent.trim())
  ]);
  check("两端显示同一个房间码", roomCodes[0] === roomCode && roomCodes[1] === roomCode, JSON.stringify(roomCodes));

  const lobby = await Promise.all([
    A.page.evaluate(() => {
      const g = window.__garden.game;
      const names = [...document.querySelectorAll("#nameplates .np-name")].map((el) => el.textContent);
      return {
        badge: document.getElementById("net-badge").textContent,
        badgeVisible: !document.getElementById("net-badge").classList.contains("hidden"),
        remotes: g.debugGetNetState().remotes.map((r) => r.name),
        names
      };
    }),
    B.page.evaluate(() => {
      const g = window.__garden.game;
      return {
        badge: document.getElementById("net-badge").textContent,
        badgeVisible: !document.getElementById("net-badge").classList.contains("hidden"),
        remotes: g.debugGetNetState().remotes.map((r) => r.name),
        names: [...document.querySelectorAll("#nameplates .np-name")].map((el) => el.textContent)
      };
    })
  ]);
  check("两面都进入联机房间并看到对方猫与名牌", lobby[0].remotes.includes("联机奶牛") && lobby[1].remotes.includes("联机阿橘") && lobby[0].names.includes("联机奶牛") && lobby[1].names.includes("联机阿橘"), JSON.stringify(lobby));
  check("HUD 显示联机角标与人数", lobby[0].badgeVisible && lobby[0].badge.includes("联机") && lobby[0].badge.includes("/12"), lobby[0].badge);
  await A.page.screenshot({ path: path.join(artifacts, "garden-online-lobby.png") });

  // 2) 服务器判定：两只猫面对面站住 1 秒开战。
  await A.page.evaluate(() => window.__garden.game.debugPlacePlayer(0, 35.2, 0));
  await B.page.evaluate(() => window.__garden.game.debugPlacePlayer(0, 37.8, Math.PI));
  await waitFor(A.page, () => window.__garden.game.state === "battle" && window.__garden.game.netBattle === true, null, 8000, "A in net battle");
  await waitFor(B.page, () => window.__garden.game.state === "battle" && window.__garden.game.netBattle === true, null, 8000, "B in net battle");
  const battleInfo = await Promise.all([
    A.page.evaluate(() => {
      const g = window.__garden.game;
      return {
        enemy: g.battle?.npc.def.name,
        selfHp: g.battle?.self.hp,
        selfMorale: g.battle?.self.morale,
        hudVisible: !document.getElementById("battle-hud").classList.contains("hidden"),
        enemyName: document.getElementById("battle-enemy-name").textContent
      };
    }),
    B.page.evaluate(() => {
      const g = window.__garden.game;
      return { enemy: g.battle?.npc.def.name, hudVisible: !document.getElementById("battle-hud").classList.contains("hidden") };
    })
  ]);
  check("服务器判定 1 秒对视开战并弹出战斗 HUD", battleInfo[0].enemy === "联机奶牛" && battleInfo[1].enemy === "联机阿橘" && battleInfo[0].hudVisible && battleInfo[1].hudVisible && battleInfo[0].selfHp === 105 && battleInfo[0].selfMorale === 0, JSON.stringify(battleInfo));

  // 3) Q 老吴：服务器读条 0.45s → 双方快照士气 +7。
  await A.page.keyboard.press("KeyQ");
  await waitFor(A.page, () => window.__garden.game.battle?.self.morale === 7 && window.__garden.game.battle?.self.action === null, null, 4000, "A morale 7");
  await waitFor(B.page, () => window.__garden.game.battle?.enemy.morale === 7, null, 4000, "B sees A morale 7");

  // 4) F 轻拍：B 掉 6 点战意（士气 7 → 下爪伤害 6；命中后 A 士气 7-10=0）。
  await A.page.keyboard.press("KeyF");
  await waitFor(B.page, () => (window.__garden.game.battle?.self.hp ?? 105) < 105, null, 4000, "B hp dropped");
  const hpAfterLight = await B.page.evaluate(() => window.__garden.game.battle?.self.hp);
  check("联机轻拍命中按服务器规则掉血", hpAfterLight === 99, `B hp=${hpAfterLight}`);

  // 5) B 读条内个，A 哈气打断并拿到重拍窗口；A 重拍命中掉 15。
  await waitFor(B.page, () => (window.__garden.game.battle?.self.stagger ?? 1) <= 0, null, 3000, "B stagger ended");
  await B.page.keyboard.press("KeyC");
  await waitFor(B.page, () => window.__garden.game.battle?.self.action?.type === "c", null, 2500, "B casting c");
  await waitFor(A.page, () => window.__garden.game.battle?.self.action === null, null, 2500, "A light recovery");
  await A.page.keyboard.press("KeyX");
  await waitFor(A.page, () => (window.__garden.game.battle?.self.counterReady ?? 0) > 0, null, 2500, "A counter ready");
  await waitFor(B.page, () => window.__garden.game.battle?.self.action === null && (window.__garden.game.battle?.self.stagger ?? 0) > 0.2, null, 2500, "B interrupted");
  await A.page.screenshot({ path: path.join(artifacts, "garden-online-haha.png") });
  await waitFor(A.page, () => window.__garden.game.battle?.self.action === null, null, 2500, "A haha finished");
  const hpBeforeHeavy = await B.page.evaluate(() => window.__garden.game.battle?.self.hp);
  await A.page.keyboard.press("KeyF");
  await waitFor(B.page, () => (window.__garden.game.battle?.self.hp ?? 999) < 99, null, 4000, "B hit by heavy");
  const hpAfterHeavy = await B.page.evaluate(() => window.__garden.game.battle?.self.hp);
  check("联机哈气打断施法 + 重拍命中（11 伤害）", hpBeforeHeavy === 99 && hpAfterHeavy === 88, `hp ${hpBeforeHeavy} → ${hpAfterHeavy}`);
  await A.page.screenshot({ path: path.join(artifacts, "garden-online-battle.png") });

  // 6) B 长按 T 逃跑：服务器 1.5s 判定 → 双方回探索，B 面子 -3、逃跑 +1。
  await waitFor(B.page, () => (window.__garden.game.battle?.self.stagger ?? 1) <= 0 && window.__garden.game.battle?.self.action === null, null, 4000, "B ready to escape");
  const beforeEscape = await B.page.evaluate(() => ({ face: window.__garden.game.player.face, escapes: window.__garden.game.stats.escapes }));
  await B.page.keyboard.down("KeyT");
  await sleep(1700);
  await B.page.keyboard.up("KeyT");
  await waitFor(A.page, () => window.__garden.game.state === "explore" && window.__garden.game.netBattle === false, null, 5000, "A explore after escape");
  await waitFor(B.page, () => window.__garden.game.state === "explore" && window.__garden.game.netBattle === false, null, 5000, "B explore after escape");
  const afterEscape = await B.page.evaluate(() => ({
    face: window.__garden.game.player.face,
    escapes: window.__garden.game.stats.escapes,
    hudBattleHidden: document.getElementById("battle-hud").classList.contains("hidden")
  }));
  check("联机长按 T 逃跑成功并扣面子", afterEscape.face === beforeEscape.face - 3 && afterEscape.escapes === beforeEscape.escapes + 1 && afterEscape.hudBattleHidden, JSON.stringify({ beforeEscape, afterEscape }));

  // 7) B 关掉页面 → A 这边远端模型与名牌被清理，A 仍在联机。
  await B.context.close();
  await waitFor(A.page, () => window.__garden.game.debugGetNetState().remotes.length === 0, null, 6000, "remote removed");
  const afterLeave = await A.page.evaluate(() => {
    const g = window.__garden.game;
    const names = [...document.querySelectorAll("#nameplates .np-name")].map((el) => el.textContent);
    return { online: g.online, remotes: g.debugGetNetState().remotes.length, stillHasRemoteNameplate: names.includes("联机奶牛"), badge: document.getElementById("net-badge").textContent };
  });
  check("对方掉线后远端猫与名牌被清理，自己仍在联机", afterLeave.online && afterLeave.remotes === 0 && !afterLeave.stillHasRemoteNameplate && afterLeave.badge.includes("1/12"), JSON.stringify(afterLeave));

  // 8) 联机房间里仍可与本地 AI 对战（本地 NPC 战斗层不被联机关闭）。
  await A.page.evaluate(() => {
    const g = window.__garden.game;
    g.debugPlaceNearNpc("peilian", 2.8);
    g.debugStartBattle("peilian");
  });
  await waitFor(
    A.page,
    () => window.__garden.game.state === "battle" && window.__garden.game.netBattle === false && window.__garden.game.online === true,
    null,
    5000,
    "AI battle while online"
  );
  const aiOnline = await A.page.evaluate(() => ({
    online: window.__garden.game.online,
    state: window.__garden.game.state,
    netBattle: window.__garden.game.netBattle,
    enemy: window.__garden.game.battle?.npc.def.name
  }));
  check("联机状态下可与 AI 对战", aiOnline.online && aiOnline.state === "battle" && aiOnline.netBattle === false, JSON.stringify(aiOnline));

  check("无 console error / pageerror", errors.length === 0, errors.slice(0, 6).join(" | "));
  await A.context.close();
} catch (error) {
  errors.push(`script: ${error instanceof Error ? error.stack ?? error.message : String(error)}`);
  check("联机验收脚本完整执行", false, error instanceof Error ? error.message : String(error));
} finally {
  fs.writeFileSync(
    path.join(artifacts, "garden-online-report.json"),
    JSON.stringify({ pageUrl: PAGE_URL, time: new Date().toISOString(), results, errors }, null, 2)
  );
  await browser.close();
}

const failed = results.filter((result) => !result.ok);
console.log(`\n${results.length - failed.length}/${results.length} 项通过；${errors.length} 个错误。`);
if (failed.length || errors.length) process.exit(1);
