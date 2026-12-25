import * as THREE from "three";
import { GameAudio } from "./audio";
import { Game } from "./game";
import { GardenNet } from "./netGarden";
import { CatPreview } from "./preview";
import { Hud } from "./ui";
import { World } from "./world";

const gameCanvas = document.getElementById("game-canvas") as HTMLCanvasElement;
const previewCanvas = document.getElementById("preview-canvas") as HTMLCanvasElement;
// 触屏设备上限 1.5 倍像素比，给较写实的猫模型和更多场景细节留性能余量。
const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
const maxPixelRatio = coarsePointer ? 1.5 : 2;

// ------------------------------------------------------------ 手机端固定横屏
const rotateGate = document.getElementById("rotate-gate");
const rotateLockBtn = document.getElementById("rotate-lock-btn");
const orientationMq = window.matchMedia("(orientation: portrait)");
let orientationLocked = false;
let orientationLockFailed = false;
let orientationLockPending = false;

function isPhonePortrait(): boolean {
  return coarsePointer && window.innerHeight > window.innerWidth;
}

function syncOrientationGate(): void {
  const portrait = isPhonePortrait();
  document.documentElement.classList.toggle("phone-portrait", portrait);
  rotateGate?.classList.toggle("visible", portrait);
  if (rotateLockBtn) {
    rotateLockBtn.textContent = orientationLocked
      ? "已锁定横屏"
      : orientationLockFailed
        ? "无法自动锁定，请手动旋转手机"
        : "锁定横屏";
  }
}

/** 锁定横屏：优先直接锁方向（部分 Android WebView 支持），不行再请求全屏后锁定（Android Chrome）。 */
async function lockLandscape(): Promise<boolean> {
  if (!coarsePointer || orientationLocked || orientationLockPending) return orientationLocked;
  orientationLockPending = true;
  const orientation = screen.orientation as unknown as { lock?: (o: string) => Promise<void> } | undefined;
  const tryLock = async (): Promise<boolean> => {
    if (!orientation?.lock) return false;
    try {
      await orientation.lock("landscape");
      return true;
    } catch {
      return false;
    }
  };
  try {
    // 1) 直接锁定（部分浏览器/WebView 不需要全屏）
    orientationLocked = await tryLock();
    // 2) 标准路径：用户手势内先全屏，再锁定横屏
    if (!orientationLocked) {
      try {
        const root = document.documentElement;
        if (!document.fullscreenElement && root.requestFullscreen) {
          await root.requestFullscreen({ navigationUI: "hide" }).catch(() => undefined);
        }
      } catch {
        // 全屏不可用（如 iOS Safari）
      }
      if (!orientationLocked && document.fullscreenElement) orientationLocked = await tryLock();
    }
  } catch {
    orientationLocked = false;
  } finally {
    orientationLockPending = false;
    orientationLockFailed = !orientationLocked;
  }
  syncOrientationGate();
  return orientationLocked;
}

rotateLockBtn?.addEventListener("click", () => {
  orientationLockFailed = false;
  void lockLandscape();
});
// 手机端：任意一次触摸/点击都尝试锁定横屏（必须在用户手势内发起）。
if (coarsePointer) {
  const autoLock = (): void => {
    if (!orientationLocked) void lockLandscape();
  };
  document.addEventListener("pointerdown", autoLock, { passive: true });
  document.addEventListener("touchend", autoLock, { passive: true });
}
document.addEventListener("fullscreenchange", () => {
  // 退出全屏时浏览器会解除方向锁；重置状态，下次点击重新锁定。
  if (!document.fullscreenElement && orientationLocked) orientationLocked = false;
  syncOrientationGate();
});
window.addEventListener("resize", syncOrientationGate);
window.addEventListener("orientationchange", syncOrientationGate);
screen.orientation?.addEventListener?.("change", syncOrientationGate);
orientationMq.addEventListener?.("change", syncOrientationGate);
syncOrientationGate();

const renderer = new THREE.WebGLRenderer({
  canvas: gameCanvas,
  antialias: true,
  powerPreference: "high-performance"
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxPixelRatio));
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const world = new World(scene);
const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.08, 340);
scene.add(camera);
const audio = new GameAudio();
const hud = new Hud();
const preview = new CatPreview(previewCanvas);
preview.setAppearance(hud.getAppearance());
const game = new Game(scene, world, hud, audio);
game.setDifficulty(hud.getDifficulty());
hud.onDifficultyChange = (difficulty) => game.setDifficulty(difficulty);
let net: GardenNet | null = null;

// ------------------------------------------------------------ 第一人称爪子（挂在相机上）

const fpPaws = new THREE.Group();
const fpPawL = new THREE.Group();
const fpPawR = new THREE.Group();
{
  const pawMat = new THREE.MeshStandardMaterial({ color: "#f7efe0", roughness: 0.86 });
  const legMat = new THREE.MeshStandardMaterial({ color: "#d9a066", roughness: 0.86 });
  const makePaw = (target: THREE.Group, side: -1 | 1): void => {
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.24, 4, 8), legMat);
    leg.position.set(0, 0.12, 0.1);
    leg.rotation.x = 1.05;
    const paw = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), pawMat);
    paw.scale.set(0.095, 0.06, 0.145);
    paw.position.set(0, 0, 0);
    target.add(leg, paw);
    for (let i = -1; i <= 1; i++) {
      const toe = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 6), pawMat);
      toe.position.set(i * 0.052, 0.012, 0.115);
      target.add(toe);
    }
    target.position.set(side * 0.6, -0.49, -1.05);
    target.rotation.set(-0.35, side * 0.16, side * 0.08);
    fpPaws.add(target);
  };
  makePaw(fpPawL, -1);
  makePaw(fpPawR, 1);
  fpPaws.scale.setScalar(0.55);
  camera.add(fpPaws);
}

function updateFirstPersonPaws(time: number): void {
  const visible = game.started && game.firstPerson && game.state !== "down" && !(game.player.busy && game.player.busy.pose === "sleep");
  fpPaws.visible = visible;
  if (!visible) return;
  const moving = game.player.moving;
  const stride = moving ? Math.sin(time * 11) : 0;
  const bob = Math.sin(time * 2.2) * 0.006;
  fpPawL.position.set(-0.6, -0.49 + bob + stride * 0.045, -1.05 + stride * 0.07);
  fpPawR.position.set(0.6, -0.49 + bob - stride * 0.045, -1.05 - stride * 0.07);
  fpPawL.rotation.set(-0.35, -0.16 + stride * 0.08, -0.08);
  fpPawR.rotation.set(-0.35, 0.16 - stride * 0.08, 0.08);

  const action = game.battle?.self.action;
  if (action && (action.type === "attack" || action.type === "heavy")) {
    const p = Math.min(1, action.t / Math.max(0.01, action.duration));
    const swing = Math.sin(p * Math.PI);
    fpPawR.position.set(0.52 - swing * 0.3, -0.47 + swing * 0.34, -1.05 - swing * 0.42);
    fpPawR.rotation.set(-0.35 - swing * 0.95, 0.34 - swing * 0.5, 0.08);
  } else if (action && action.type === "x") {
    const p = Math.min(1, action.t / Math.max(0.01, action.duration));
    const lift = Math.sin(p * Math.PI);
    fpPawL.position.y += lift * 0.14;
    fpPawR.position.y += lift * 0.14;
    fpPawL.position.z -= lift * 0.16;
    fpPawR.position.z -= lift * 0.16;
  } else if (game.battle?.grapple) {
    const tap = Math.abs(Math.sin(time * 14));
    fpPawR.position.z -= tap * 0.22;
    fpPawL.position.z -= (1 - tap) * 0.16;
  } else if (action && action.type === "g") {
    fpPawL.position.y += 0.1 + Math.sin(time * 4) * 0.015;
    fpPawR.position.y += 0.1 + Math.sin(time * 4 + 1) * 0.015;
  }
  // 用玩家毛色染一下前腿（外观不同，爪子的毛色也不同）。
  const furColor = game.player.model.appearance.fur;
  const legMesh = fpPawL.children[0] as THREE.Mesh | undefined;
  if (legMesh && legMesh.material instanceof THREE.MeshStandardMaterial) {
    legMesh.material.color.set(furColor).lerp(new THREE.Color("#fff3e2"), 0.25);
  }
}

let started = false;
let simTime = 0;
let lockTried = false;
/** 鼠标拖拽转视角：任何环境（包括拿不到指针锁的浏览器 / iframe）都能转镜头。 */
let suppressLockClickUntil = 0;
let lookPointerId: number | null = null;
let lastLookX = 0;
let lastLookY = 0;
let lookDragDistance = 0;
let lookDragIsMouse = false;

const moveCodeMap: Record<string, "forward" | "back" | "left" | "right"> = {
  KeyW: "forward",
  ArrowUp: "forward",
  KeyS: "back",
  ArrowDown: "back",
  KeyA: "left",
  ArrowLeft: "left",
  KeyD: "right",
  ArrowRight: "right"
};

const actionCodeMap: Record<string, string> = {
  KeyQ: "q",
  KeyC: "c",
  KeyG: "g",
  KeyX: "x",
  KeyF: "f",
  KeyT: "t"
};

function requestGamePointerLock(): void {
  if (coarsePointer || !game.started) return;
  try {
    const maybePromise = (gameCanvas.requestPointerLock as unknown as () => Promise<void> | void)();
    if (maybePromise && typeof (maybePromise as Promise<void>).catch === "function") {
      void (maybePromise as Promise<void>).catch(() => undefined);
    }
    lockTried = true;
  } catch {
    // 无指针锁环境（自动化浏览器 / 部分内嵌浏览器）仍可用键盘与拖拽视角。
  }
}

function startGame(): void {
  if (started) return;
  started = true;
  // 手机端进入游戏时顺手尝试锁定横屏（必须紧跟用户点击）。
  void lockLandscape();
  // 必须在用户点击的同一个任务里请求指针锁，否则浏览器会拒绝。
  try {
    const maybePromise = (gameCanvas.requestPointerLock as unknown as () => Promise<void> | void)();
    if (maybePromise && typeof (maybePromise as Promise<void>).catch === "function") {
      void (maybePromise as Promise<void>).catch(() => undefined);
    }
    lockTried = true;
  } catch {
    // ignore
  }
  void audio.init();
  game.begin(hud.getAppearance());
  hud.hideStartScreen();
  preview.setVisible(false);
  gameCanvas.focus();
  syncPointerHint();
}

function syncPointerHint(): void {
  if (!game.started) return;
  if (coarsePointer) {
    hud.setPointerLocked(true);
    return;
  }
  const locked = document.pointerLockElement === gameCanvas;
  hud.setPointerLocked(locked);
}

hud.onStart = startGame;
hud.onActionDown = (action) => {
  if (hud.isHelpOpen) return;
  game.actionDown(action);
};
hud.onActionUp = (action) => game.actionUp(action);
hud.onAppearanceChange = (appearance) => preview.setAppearance(appearance);
hud.onToggleView = () => game.toggleView();
hud.onToggleMute = () => {
  const muted = audio.toggleMute();
  if (muted) audio.chantStop();
  return muted;
};
hud.onTouchInteract = () => {
  if (!hud.isHelpOpen) game.interact();
};
hud.onUiClick = () => audio.uiClick();
hud.onRandomEvent = () => {
  if (!hud.isHelpOpen) game.triggerDemoEvent();
};
hud.onResetProfile = () => game.resetProfile();
hud.setVoiceLabel(audio.isVoiceEnabled);
hud.onToggleVoice = () => {
  const enabled = audio.toggleVoice();
  if (!enabled) audio.chantStop();
  return enabled;
};

/** 进入联机猫猫斗：创建房间或凭房间码加入；失败自动留在单机。 */
async function connectOnline(mode: "create" | "join" = "create", roomCode = ""): Promise<void> {
  if (net || game.online) return;
  hud.setNetStatus(mode === "join" ? "加入房间中…" : "创建房间中…", "warn");
  const candidate = new GardenNet();
  candidate.onSnapshot = (snapshot) => {
    game.applyNetSnapshot(snapshot);
    if (snapshot.roomCode) hud.setRoomCode(snapshot.roomCode);
  };
  candidate.onEvent = (event) => game.handleNetEvent(event);
  candidate.onStatus = (status, text) => {
    if (status === "online") {
      hud.setNetStatus("联机中", "online");
    } else if (status === "connecting" || status === "reconnecting") {
      hud.setNetStatus(text, "warn");
    } else if (status === "error") {
      hud.setNetStatus(null);
      hud.setRoomCode(null);
      hud.toast(`${text}，已留在单机模式（刷新页面可重试）。`, "bad", 4600);
      if (game.online) game.setOnline(null);
      net = null;
    } else if (status === "left") {
      hud.setNetStatus(null);
      hud.setRoomCode(null);
    }
  };
  try {
    if (mode === "join") {
      await candidate.joinRoomByCode(roomCode, game.player.name, game.getTitle(), hud.getAppearance());
    } else {
      await candidate.createRoom(game.player.name, game.getTitle(), hud.getAppearance());
    }
    net = candidate;
    game.setOnline(candidate, candidate.sessionId);
  } catch {
    net = null;
    hud.setNetStatus(null);
    hud.setRoomCode(null);
    hud.toast(
      mode === "join" ? "加入房间失败：房间码不存在或房间已关闭。" : "联机服务器没开或创建房间失败，已留在单机模式。",
      "bad",
      4200
    );
  }
}

hud.onStartOnline = () => {
  startGame();
  void connectOnline("create");
};

hud.onJoinRoom = (code: string) => {
  startGame();
  void connectOnline("join", code);
};

gameCanvas.addEventListener("click", () => {
  if (!game.started) return;
  if (hud.isHelpOpen) return;
  // 刚用鼠标拖完视角：这次松手产生的 click 不再请求指针锁。
  if (performance.now() < suppressLockClickUntil) return;
  if (document.pointerLockElement !== gameCanvas) requestGamePointerLock();
});
gameCanvas.addEventListener("contextmenu", (event) => event.preventDefault());

document.addEventListener("pointerlockchange", () => {
  syncPointerHint();
});
document.addEventListener("pointerlockerror", () => {
  syncPointerHint();
});

document.addEventListener("mousemove", (event) => {
  if (document.pointerLockElement === gameCanvas && game.started && !hud.isHelpOpen) {
    game.look(event.movementX, event.movementY);
  }
});

window.addEventListener("keydown", (event) => {
  if (event.code === "Escape" && hud.isHelpOpen) {
    hud.toggleHelp(false);
    return;
  }
  // H：随时打开 / 收起说明与战绩面板（战斗中也可用）。
  if (event.code === "KeyH" && game.started && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    if (!event.repeat) hud.toggleHelp();
    return;
  }
  if (!game.started || hud.isHelpOpen) return;
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const direction = moveCodeMap[event.code];
  if (direction) {
    event.preventDefault();
    game.setMoveKey(direction, true);
    return;
  }
  if (event.repeat) return;
  const action = actionCodeMap[event.code];
  if (action) {
    event.preventDefault();
    audio.uiClick();
    game.actionDown(action);
    return;
  }
  switch (event.code) {
    case "KeyE":
      event.preventDefault();
      game.interact();
      break;
    case "KeyV":
      event.preventDefault();
      game.toggleView();
      break;
    case "KeyR":
      // 镜头回正：探索转回猫背后，战斗重新正对对手。
      event.preventDefault();
      game.resetCamera();
      break;
    case "KeyM": {
      event.preventDefault();
      const muted = audio.toggleMute();
      if (muted) audio.chantStop();
      hud.setMuteLabel(muted);
      break;
    }
    case "KeyN": {
      // N：只开关语音（老吴 / 内个 / 居民 / 广播），猫叫、音效、BGM 不受影响。
      event.preventDefault();
      const enabled = audio.toggleVoice();
      if (!enabled) audio.chantStop();
      hud.setVoiceLabel(enabled);
      hud.toast(enabled ? "语音已开启" : "语音已关闭（猫叫 / 音效 / BGM 不受影响）", "", 1800);
      break;
    }
    default:
      break;
  }
});

window.addEventListener("keyup", (event) => {
  const direction = moveCodeMap[event.code];
  if (direction) {
    game.setMoveKey(direction, false);
    return;
  }
  const action = actionCodeMap[event.code];
  if (action) game.actionUp(action);
});

function resetPressedInputs(): void {
  game.setMoveKey("forward", false);
  game.setMoveKey("back", false);
  game.setMoveKey("left", false);
  game.setMoveKey("right", false);
  game.setTouchMove(0, 0);
  game.actionUp("f");
  game.actionUp("t");
  if (stickPointerId !== null) {
    stickPointerId = null;
    touchKnob.style.transform = "translate(0px, 0px)";
  }
  lookPointerId = null;
  lookDragDistance = 0;
}

window.addEventListener("blur", resetPressedInputs);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) resetPressedInputs();
});

// ------------------------------------------------------------ 触屏摇杆 / 视角

const touchStick = document.getElementById("touch-stick") as HTMLDivElement;
const touchKnob = document.getElementById("touch-knob") as HTMLDivElement;
let stickPointerId: number | null = null;

function updateStick(event: PointerEvent): void {
  const rect = touchStick.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  let dx = (event.clientX - cx) / (rect.width / 2);
  let dy = (cy - event.clientY) / (rect.height / 2);
  const length = Math.hypot(dx, dy);
  if (length > 1) {
    dx /= length;
    dy /= length;
  }
  game.setTouchMove(dx, dy);
  touchKnob.style.transform = `translate(${(dx * 30).toFixed(1)}px, ${(-dy * 30).toFixed(1)}px)`;
}

touchStick.addEventListener("pointerdown", (event) => {
  if (!game.started) return;
  event.preventDefault();
  stickPointerId = event.pointerId;
  try {
    touchStick.setPointerCapture(event.pointerId);
  } catch {
    // ignore
  }
  updateStick(event);
});
touchStick.addEventListener("pointermove", (event) => {
  if (event.pointerId !== stickPointerId) return;
  updateStick(event);
});
function releaseStick(event: PointerEvent): void {
  if (event.pointerId !== stickPointerId) return;
  stickPointerId = null;
  game.setTouchMove(0, 0);
  touchKnob.style.transform = "translate(0px, 0px)";
}
touchStick.addEventListener("pointerup", releaseStick);
touchStick.addEventListener("pointercancel", releaseStick);

// 统一视角拖拽：触屏 / 鼠标左键 / 鼠标右键都能按住拖动转镜头；有指针锁时由 movementX/Y 接管。
gameCanvas.addEventListener("pointerdown", (event) => {
  if (!game.started || hud.isHelpOpen) return;
  if (document.pointerLockElement === gameCanvas) return;
  if (event.pointerType === "mouse" && event.button !== 0 && event.button !== 2) return;
  if (lookPointerId !== null) return;
  if (event.pointerType === "touch") event.preventDefault();
  lookPointerId = event.pointerId;
  lastLookX = event.clientX;
  lastLookY = event.clientY;
  lookDragDistance = 0;
  lookDragIsMouse = event.pointerType === "mouse";
  try {
    gameCanvas.setPointerCapture(event.pointerId);
  } catch {
    // ignore
  }
});
gameCanvas.addEventListener("pointermove", (event) => {
  if (event.pointerId !== lookPointerId) return;
  const dx = event.clientX - lastLookX;
  const dy = event.clientY - lastLookY;
  lastLookX = event.clientX;
  lastLookY = event.clientY;
  if (dx === 0 && dy === 0) return;
  lookDragDistance += Math.hypot(dx, dy);
  // 触屏手指比鼠标拖得更“粗”，给 1.35 倍；鼠标拖拽 1.12 倍。
  const scale = event.pointerType === "touch" ? 1.35 : 1.12;
  game.look(dx * scale, dy * scale);
});
function releaseLook(event: PointerEvent): void {
  if (event.pointerId !== lookPointerId) return;
  lookPointerId = null;
  if (lookDragIsMouse && lookDragDistance > 6) suppressLockClickUntil = performance.now() + 350;
  lookDragDistance = 0;
}
gameCanvas.addEventListener("pointerup", releaseLook);
gameCanvas.addEventListener("pointercancel", releaseLook);
gameCanvas.addEventListener("lostpointercapture", releaseLook);

// ------------------------------------------------------------ 相机

const forward = new THREE.Vector3();
const target = new THREE.Vector3();
const desired = new THREE.Vector3();
let currentFov = 58;

function updateCamera(dt: number, time: number): void {
  if (!game.started) {
    fpPaws.visible = false;
    fpPaws.position.set(0, 0, 0);
    const angle = time * 0.036 + 0.5;
    camera.position.set(Math.sin(angle) * 47, 15.5, 8 + Math.cos(angle) * 47);
    camera.lookAt(0, 4.6, 7);
    camera.fov = 46;
    if (Math.abs(camera.fov - currentFov) > 0.01) {
      currentFov = camera.fov;
      camera.updateProjectionMatrix();
    }
    camera.updateMatrixWorld();
    return;
  }

  const narrow = camera.aspect < 0.78;
  const yaw = game.cameraYaw;
  const pitch = game.cameraPitch;
  const cosPitch = Math.cos(pitch);
  const sinPitch = Math.sin(pitch);
  forward.set(Math.sin(yaw) * cosPitch, -sinPitch, Math.cos(yaw) * cosPitch);
  const size = game.player.model.appearance.size;
  const p = game.player.pos;
  const inBattle = game.state === "battle";
  const punch = game.camPunch;

  if (game.firstPerson) {
    const eye = 1.02 * size;
    camera.position.set(p.x + Math.sin(yaw) * 0.14, p.y + eye, p.z + Math.cos(yaw) * 0.14);
    camera.lookAt(camera.position.x + forward.x, camera.position.y + forward.y, camera.position.z + forward.z);
    camera.fov = 72 - punch * 3;
    // 爪子：相机在玩家眼睛位置、朝 -Z 看；fpPaws 作为相机子节点自然叠在画面下方。
    fpPaws.position.set(0, Math.sin(time * 11) * 0, 0);
  } else {
    if (inBattle && game.battle) {
      // 战斗相机：以两只猫的中点为注视点，从玩家肩后侧拍，保证双方都在画面里；暴击/重拍时短暂推近。
      const enemyPos = game.battle.npc.pos;
      target.set((p.x + enemyPos.x) / 2, p.y + 1.04 * size + 0.08, (p.z + enemyPos.z) / 2);
      const backX = -Math.sin(yaw);
      const backZ = -Math.cos(yaw);
      const sideX = -Math.cos(yaw);
      const sideZ = Math.sin(yaw);
      const wanted = (narrow ? 5.15 : 4.85) - punch * 0.55;
      const side = narrow ? 0.45 : 1.08;
      let allowed = wanted;
      for (let i = 1; i <= 12; i++) {
        const t = (wanted * i) / 12;
        const x = target.x + backX * cosPitch * t + sideX * side;
        const z = target.z + backZ * cosPitch * t + sideZ * side;
        if (world.isBlocked(x, z, 0.28)) {
          allowed = Math.max(0.9, t - 0.55);
          break;
        }
      }
      desired.set(
        target.x + backX * cosPitch * allowed + sideX * side,
        target.y + sinPitch * allowed + 0.22,
        target.z + backZ * cosPitch * allowed + sideZ * side
      );
      if (desired.y < 0.38) desired.y = 0.38;
      camera.position.copy(desired);
      camera.lookAt(target);
      camera.fov = (narrow ? 76 : 58) - punch * 3.2;
    } else {
      target.set(p.x, p.y + 1.02 * size, p.z);
      const wanted = 6.35;
      let allowed = wanted;
      for (let i = 1; i <= 12; i++) {
        const t = (wanted * i) / 12;
        const x = target.x - Math.sin(yaw) * cosPitch * t;
        const z = target.z - Math.cos(yaw) * cosPitch * t;
        if (world.isBlocked(x, z, 0.28)) {
          allowed = Math.max(0.9, t - 0.55);
          break;
        }
      }
      desired.set(
        target.x - forward.x * allowed,
        target.y - forward.y * allowed,
        target.z - forward.z * allowed
      );
      if (desired.y < 0.38) desired.y = 0.38;
      camera.position.copy(desired);
      camera.lookAt(target);
      camera.fov = (narrow ? 64 : 58) - punch * 2.4;
    }
  }

  if (game.shake > 0) {
    const s = game.shake;
    camera.position.x += (Math.random() - 0.5) * s * 0.36;
    camera.position.y += (Math.random() - 0.5) * s * 0.32;
    camera.rotateZ((Math.random() - 0.5) * s * 0.045);
  }

  updateFirstPersonPaws(time);

  if (Math.abs(camera.fov - currentFov) > 0.01) {
    currentFov = camera.fov;
    camera.updateProjectionMatrix();
  }
  camera.updateMatrixWorld();
}

function resize(): void {
  const width = window.innerWidth;
  const height = window.innerHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxPixelRatio));
  renderer.setSize(width, height, false);
  camera.aspect = width / Math.max(1, height);
  camera.updateProjectionMatrix();
  preview.resize();
}
window.addEventListener("resize", resize);
resize();

let lastNow = performance.now();
let elapsed = 0;
function frame(now: number): void {
  requestAnimationFrame(frame);
  const rawDt = (now - lastNow) / 1000;
  lastNow = now;
  const dt = Math.min(Math.max(rawDt, 0), 0.05);
  if (!hud.isHelpOpen) {
    elapsed += dt;
    game.update(dt);
    world.update(dt, elapsed);
  }
  updateCamera(dt, elapsed);
  if (game.started) {
    game.updateNameplates(camera);
  } else {
    preview.render(dt);
  }
  renderer.render(scene, camera);
}
requestAnimationFrame(frame);

// 调试 / 自动化验收钩子，不影响正常玩法。
const debugApi = {
  game,
  world,
  ui: hud,
  audio,
  renderer,
  camera,
  preview,
  start: startGame,
  connectOnline,
  getNet: () => net
};
(window as unknown as { __garden: typeof debugApi }).__garden = debugApi;
