/**
 * 手机端只有横屏：
 * 当触屏设备处于竖屏视口时，把整个 #app 用 CSS 旋转 90° 当作横向舞台
 * （逻辑宽 = innerHeight，逻辑高 = innerWidth）。这样默认就是横屏布局，
 * 不再显示“请把手机横过来”的竖屏页面；用户把手机转成横屏后会自动恢复原生横屏。
 * CSS 侧通过 --app-vw / --app-vh 使用同一套逻辑尺寸。
 */

const coarseQuery = typeof window !== "undefined" ? window.matchMedia("(pointer: coarse)") : null;

let stageRotated = false;
let logicalWidth = typeof window !== "undefined" ? window.innerWidth : 1280;
let logicalHeight = typeof window !== "undefined" ? window.innerHeight : 720;

export function isStageRotated(): boolean {
  return stageRotated;
}

export function getLogicalViewport(): { width: number; height: number } {
  return { width: logicalWidth, height: logicalHeight };
}

/** 根据当前视口刷新“是否旋转舞台”，并写入 CSS 变量。返回是否发生了变化。 */
export function updateStageState(): boolean {
  const rotate = Boolean(coarseQuery?.matches) && window.innerHeight > window.innerWidth;
  const changed = rotate !== stageRotated;
  stageRotated = rotate;
  logicalWidth = rotate ? window.innerHeight : window.innerWidth;
  logicalHeight = rotate ? window.innerWidth : window.innerHeight;
  const root = document.documentElement;
  root.classList.toggle("force-landscape", rotate);
  root.style.setProperty("--app-vw", `${logicalWidth}px`);
  root.style.setProperty("--app-vh", `${logicalHeight}px`);
  return changed;
}

/**
 * 把屏幕坐标的位移（x 向右、y 向下为正）换算成舞台逻辑坐标的位移。
 * 舞台旋转 90° 时逻辑 x = 屏幕 y，逻辑 y = -屏幕 x。
 */
export function rotateScreenDelta(dx: number, dy: number): { dx: number; dy: number } {
  return stageRotated ? { dx: dy, dy: -dx } : { dx, dy };
}
