/**
 * 房间码 → Colyseus roomId 的进程内登记表。
 * 「创建房间」时由服务器生成 5 位房间码（避开 0/O/1/I 等易混字符），
 * 「加入房间」时客户端先 GET /api/room-code/<code> 拿到 roomId，再 joinById。
 * 房间销毁时自动注销；服务器进程重启后房间码全部失效（房间本身也不存在了）。
 */
const codes = new Map<string, string>();
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateRoomCode(): string {
  for (let attempt = 0; attempt < 1000; attempt++) {
    let code = "";
    for (let i = 0; i < 5; i++) code += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
    if (!codes.has(code)) return code;
  }
  // 极端情况下兜底：用时间戳生成，长度仍为 5。
  let code = "";
  let n = Date.now();
  for (let i = 0; i < 5; i++) {
    code += ALPHABET[n % ALPHABET.length];
    n = Math.floor(n / ALPHABET.length);
  }
  return code;
}

export function registerRoomCode(code: string, roomId: string): void {
  codes.set(code, roomId);
}

export function unregisterRoomCode(code: string): void {
  codes.delete(code);
}

export function resolveRoomCode(code: string): string | undefined {
  return codes.get(code.trim().toUpperCase());
}

export function normalizeRoomCode(code: string): string {
  return code.trim().toUpperCase();
}
