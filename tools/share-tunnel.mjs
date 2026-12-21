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
const { pinggy } = await import("@pinggy/pinggy");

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
