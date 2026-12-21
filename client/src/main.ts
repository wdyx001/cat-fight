import Phaser from "phaser";
import "./style.css";
import { NetClient } from "./net";
import { MainScene } from "./scene";

const joinOverlay = document.getElementById("join-overlay") as HTMLDivElement;
const joinBtn = document.getElementById("join-btn") as HTMLButtonElement;
const nameInput = document.getElementById("name-input") as HTMLInputElement;
const joinStatus = document.getElementById("join-status") as HTMLParagraphElement;

let net: NetClient | null = null;
let game: Phaser.Game | null = null;
let joining = false;

function resolveEndpoint(): string {
  const params = new URLSearchParams(window.location.search);
  const fromQuery = params.get("server");
  if (fromQuery) return fromQuery;
  const fromEnv = import.meta.env.VITE_SERVER_URL as string | undefined;
  if (fromEnv) return fromEnv;
  const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
  // 开发时 Vite 运行在 5173，服务器默认在 2567；构建后由同一服务器托管，直接同源。
  if (window.location.port === "5173") {
    return `${proto}//${window.location.hostname}:2567`;
  }
  return `${proto}//${window.location.host}`;
}

function restoreName(): void {
  try {
    const saved = window.localStorage.getItem("catfight-name");
    if (saved) nameInput.value = saved;
  } catch {
    // ignore
  }
}

function setJoinStatus(text: string, isError = false): void {
  joinStatus.textContent = text;
  joinStatus.classList.toggle("error", isError);
}

async function joinGame(): Promise<void> {
  if (joining) return;
  joining = true;
  joinBtn.disabled = true;

  let name = nameInput.value.trim().slice(0, 16);
  if (!name) name = `猫咪${100 + Math.floor(Math.random() * 900)}`;
  nameInput.value = name;
  try {
    window.localStorage.setItem("catfight-name", name);
  } catch {
    // ignore
  }

  const endpoint = resolveEndpoint();
  setJoinStatus(`正在连接 ${endpoint} …`);
  const client = new NetClient(endpoint);
  client.onStatus = (text, kind) => {
    setJoinStatus(text, kind === "error");
  };

  try {
    await client.join(name);
  } catch (err) {
    console.error("[catfight] join failed", err);
    const message = err instanceof Error ? err.message : String(err);
    setJoinStatus(`连接失败：${message}。请确认服务器已启动（npm run dev）。`, true);
    joining = false;
    joinBtn.disabled = false;
    return;
  }

  net = client;
  joinOverlay.classList.add("hidden");

  // 直接把已连接的 NetClient 交给场景，避免 Phaser 启动时序问题。
  game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: "game-root",
    backgroundColor: "#2d4a2f",
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
      width: window.innerWidth,
      height: window.innerHeight
    },
    render: {
      antialias: true
    },
    disableContextMenu: true,
    scene: [new MainScene(client)]
  });

  // 调试/端到端测试用；不影响游戏逻辑。
  (window as unknown as { __catfight?: { net: NetClient; game: Phaser.Game } }).__catfight = {
    net: client,
    game
  };
}

joinBtn.addEventListener("click", () => void joinGame());
nameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") void joinGame();
});
restoreName();
nameInput.focus();

window.addEventListener("beforeunload", () => {
  net?.dispose();
});
