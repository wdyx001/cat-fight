/**
 * 开启公网分享通道（Pinggy 免费版）：同时转发 HTTP 与 WebSocket，
 * 所以「3D 单机」和「联机猫猫斗」都能通过公网链接玩。
 *
 * 用法：node tools/share-tunnel.mjs [端口，默认 2567]
 *
 * 注意：Pinggy 免费通道约 60 分钟后会自动断开；本窗口不要关，
 * 断开后重新运行本脚本（或双击「分享公网.cmd」）会得到新链接。
 */
const port = Number(process.argv[2] ?? 2567);

// 这个通道工具不参与游戏运行，也不进生产依赖；本地已装在用户目录里，直接复用。
// 如果换了电脑，点「分享公网.cmd」前先执行一次：npm i -D @pinggy/pinggy
let pinggyModule;
try {
  pinggyModule = await import("@pinggy/pinggy");
} catch {
  try {
    pinggyModule = await import("file:///C:/Users/jcydd/.tunnelmole/node_modules/@pinggy/pinggy/dist/index.js");
  } catch {
    console.error("找不到 @pinggy/pinggy。请先在项目目录执行：npm i -D @pinggy/pinggy");
    process.exit(1);
  }
}
const { pinggy } = pinggyModule;

const tunnel = await pinggy.createTunnel({ forwarding: `localhost:${port}` });
await tunnel.start();
const urls = await tunnel.urls();

console.log("");
console.log("==================== 公网分享链接 ====================");
for (const url of urls) {
  console.log(`  ${url}/garden.html`);
}
console.log("======================================================");
console.log("把上面任意一条地址发给朋友即可（首次打开若出现英文提示页，点 Enter site）。");
console.log("浏览器里的联机猫猫斗走 WebSocket，这个通道支持；本窗口不要关。");
console.log("免费通道约 60 分钟会断开，断开后重新双击「分享公网.cmd」即可得到新链接。");

process.stdin.resume();
