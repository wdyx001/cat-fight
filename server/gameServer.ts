import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { Server } from "@colyseus/core";
import { WebSocketTransport } from "@colyseus/ws-transport";
import { ROOM_NAME } from "../shared/protocol";
import { GARDEN3D_ROOM_NAME } from "../shared/garden3d";
import { CatFightRoom } from "./CatFightRoom";
import { Garden3DRoom } from "./Garden3DRoom";
import { normalizeRoomCode, resolveRoomCode } from "./roomCodes";

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".wav": "audio/wav",
  ".mp3": "audio/mpeg",
  ".ogg": "audio/ogg",
  ".oga": "audio/ogg",
  ".flac": "audio/flac",
  ".webm": "video/webm",
  ".webmanifest": "application/manifest+json"
};

/** 文本类静态资源做 br / gzip 压缩：经公网隧道（上行带宽窄）时首屏能快很多。 */
const COMPRESSIBLE_EXT = new Set([".html", ".js", ".mjs", ".css", ".json", ".map", ".svg"]);

interface CompressionEntry {
  mtimeMs: number;
  size: number;
  br?: Buffer;
  gzip?: Buffer;
}

const compressionCache = new Map<string, CompressionEntry>();

function pickEncoding(req: http.IncomingMessage, ext: string, size: number): "br" | "gzip" | null {
  if (!COMPRESSIBLE_EXT.has(ext) || size < 1024) return null;
  const accept = String(req.headers["accept-encoding"] ?? "");
  if (/\bbr\b/i.test(accept)) return "br";
  if (/\bgzip\b/i.test(accept)) return "gzip";
  return null;
}

function compressedBody(filePath: string, stat: fs.Stats, encoding: "br" | "gzip"): Buffer {
  let entry = compressionCache.get(filePath);
  if (!entry || entry.mtimeMs !== stat.mtimeMs || entry.size !== stat.size) {
    entry = { mtimeMs: stat.mtimeMs, size: stat.size };
    compressionCache.set(filePath, entry);
  }
  const cached = entry[encoding];
  if (cached) return cached;
  const raw = fs.readFileSync(filePath);
  const body =
    encoding === "br"
      ? zlib.brotliCompressSync(raw, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } })
      : zlib.gzipSync(raw, { level: 6 });
  entry[encoding] = body;
  return body;
}

function staticRequestListener(root: string): http.RequestListener {
  const absoluteRoot = path.resolve(root);
  const indexPath = path.join(absoluteRoot, "index.html");

  return (req, res) => {
    const url = new URL(req.url ?? "/", "http://localhost");

    if (url.pathname === "/health") {
      res.writeHead(200, { "content-type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ ok: true, room: ROOM_NAME, serverTime: Date.now() }));
      return;
    }

    if (url.pathname.startsWith("/api/room-code/")) {
      const code = normalizeRoomCode(decodeURIComponent(url.pathname.slice("/api/room-code/".length)));
      const roomId = resolveRoomCode(code);
      res.writeHead(roomId ? 200 : 404, {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "no-store"
      });
      res.end(JSON.stringify(roomId ? { ok: true, roomCode: code, roomId } : { ok: false, error: "room_not_found" }));
      return;
    }

    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405, { "content-type": "text/plain; charset=utf-8" });
      res.end("method not allowed");
      return;
    }

    let pathname: string;
    try {
      pathname = decodeURIComponent(url.pathname);
    } catch {
      res.writeHead(400);
      res.end();
      return;
    }

    let filePath = path.resolve(absoluteRoot, "." + pathname);
    if (filePath !== absoluteRoot && !filePath.startsWith(absoluteRoot + path.sep)) {
      res.writeHead(403);
      res.end("forbidden");
      return;
    }

    let stat: fs.Stats | null = null;
    try {
      stat = fs.statSync(filePath);
    } catch {
      stat = null;
    }

    if (!stat || stat.isDirectory()) {
      // SPA fallback
      filePath = indexPath;
      try {
        stat = fs.statSync(filePath);
      } catch {
        res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
        res.end("client build not found. Run `npm run build` first, or use `npm run dev`.");
        return;
      }
    }

    const ext = path.extname(filePath).toLowerCase();
    const headers: Record<string, string> = {
      "content-type": MIME[ext] ?? "application/octet-stream",
      "cache-control": ext === ".html" ? "no-cache" : "public, max-age=3600"
    };
    const encoding = pickEncoding(req, ext, stat.size);
    if (encoding) {
      const body = compressedBody(filePath, stat, encoding);
      headers["content-encoding"] = encoding;
      headers["vary"] = "Accept-Encoding";
      headers["content-length"] = String(body.length);
      res.writeHead(200, headers);
      if (req.method === "HEAD") {
        res.end();
        return;
      }
      res.end(body);
      return;
    }
    res.writeHead(200, headers);
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    fs.createReadStream(filePath).pipe(res);
  };
}

export interface StartedGameServer {
  server: Server;
  httpServer: http.Server;
  port: number;
  host: string;
}

/**
 * 启动 Colyseus 游戏服务器；同时把 dist/client 作为静态站点挂在同一端口上。
 * 开发时也可以只跑 server，再接 Vite（5173）。
 */
export async function startGameServer(
  port = 2567,
  host = "0.0.0.0",
  clientRoot = path.resolve(process.cwd(), "dist/client")
): Promise<StartedGameServer> {
  const httpServer = http.createServer(staticRequestListener(clientRoot));
  const transport = new WebSocketTransport({
    server: httpServer,
    pingInterval: 5000,
    pingMaxRetries: 3,
    maxPayload: 64 * 1024
  });
  const server = new Server({ transport, greet: false });
  server.define(ROOM_NAME, CatFightRoom);
  server.define(GARDEN3D_ROOM_NAME, Garden3DRoom);
  await server.listen(port, host);
  const address = httpServer.address();
  const actualPort = typeof address === "object" && address !== null ? address.port : port;
  return { server, httpServer, port: actualPort, host };
}

export async function stopGameServer(started: StartedGameServer): Promise<void> {
  await started.server.gracefullyShutdown(false);
}
