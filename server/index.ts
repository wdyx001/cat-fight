import { startGameServer } from "./gameServer";

const port = Number(process.env.PORT ?? 2567);
const host = process.env.HOST ?? "0.0.0.0";

const started = await startGameServer(port, host);
console.log(`[catfight] server listening on http://127.0.0.1:${port} (host ${host})`);
console.log(`[catfight] 3D 单机/联机: http://127.0.0.1:${port}/garden.html  |  websocket rooms: catfight / garden3d`);
console.log(`[catfight] legacy 2D: http://127.0.0.1:${port}/  | client dev: http://127.0.0.1:5173 (npm run dev)`);

let shuttingDown = false;
async function shutdown(): Promise<void> {
  if (shuttingDown) return;
  shuttingDown = true;
  try {
    await started.server.gracefullyShutdown(false);
  } catch {
    // ignore
  }
  process.exit(0);
}
process.on("SIGINT", () => void shutdown());
process.on("SIGTERM", () => void shutdown());
