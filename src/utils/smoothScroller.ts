import { cursorStore } from '../core/cursorStore';

let activeScrollRafId: number | null = null;
let currentTargetTop: number | null = null;
let lastScrollInvokeTime: number = 0;

let activeHorizontalScrollRafId: number | null = null;
let currentTargetLeft: number | null = null;
let lastHorizontalScrollInvokeTime: number = 0;

/**
 * 取消進行中之平滑滾動動畫
 */
export function cancelActiveScroll(): void {
  if (activeScrollRafId !== null) {
    cancelAnimationFrame(activeScrollRafId);
    activeScrollRafId = null;
    currentTargetTop = null;
  }
}

/**
 * 取消進行中之水平平滑滾動動畫
 */
export function cancelActiveHorizontalScroll(): void {
  if (activeHorizontalScrollRafId !== null) {
    cancelAnimationFrame(activeHorizontalScrollRafId);
    activeHorizontalScrollRafId = null;
    currentTargetLeft = null;
  }
}

/**
 * 檢查當前是否正處於平滑捲動動畫中（含垂直或水平）
 */
export function isSmoothScrolling(): boolean {
  return activeScrollRafId !== null || activeHorizontalScrollRafId !== null;
}

/**
 * 具有物理阻尼感之 Ease-Out Cubic 平滑捲動引擎
 * 支援連續導航平滑接續，徹底消除因中斷動畫產生的螢幕抽搐與抖動
 */
export function animateScrollTo(
  target: HTMLElement | Window,
  targetTop: number,
  duration?: number
): void {
  const now = performance.now();
  const isContinuous = now - lastScrollInvokeTime < 240;
  lastScrollInvokeTime = now;

  const defaultDuration = cursorStore.getState().advanced?.scrollDurationMs ?? 320;
  // 連續按鍵時縮短滾動時間至 160ms，提供更輕盈俐落的響應；單次按鍵維持舒適柔和的 320ms
  const actualDuration =
    typeof duration === 'number'
      ? duration
      : (isContinuous ? Math.min(180, defaultDuration * 0.6) : defaultDuration);

  const isWin = target === window || !(target instanceof HTMLElement);
  const currentPos = isWin
    ? window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0
    : (target as HTMLElement).scrollTop;

  // 連續滾動時，若前一次目標距離當前位置不遠，平滑自前次目標累加；否則以當前位置為準
  const startTop = (isContinuous && currentTargetTop !== null && Math.abs(currentTargetTop - currentPos) < 120)
    ? currentTargetTop
    : currentPos;

  const viewportH = window.visualViewport?.height ?? window.innerHeight;
  const maxScroll = isWin
    ? Math.max(0, Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) - viewportH)
    : Math.max(0, (target as HTMLElement).scrollHeight - (target as HTMLElement).clientHeight);

  const clampedTarget = Math.max(0, Math.min(maxScroll, targetTop));

  const distance = clampedTarget - startTop;

  const isSmooth = cursorStore.getState().effects?.smoothScroll ?? true;
  if (!isSmooth || Math.abs(distance) < 1) {
    cancelActiveScroll();
    if (isWin) {
      window.scrollTo(0, clampedTarget);
    } else {
      (target as HTMLElement).scrollTop = clampedTarget;
    }
    return;
  }

  cancelActiveScroll();
  currentTargetTop = clampedTarget;
  const startTime = performance.now();
  let prevAppliedOffset = 0;

  function step(currentTime: number) {
    // 防禦 rAF 時間戳早於 performance.now() 導致負進度與反方向滾動
    const elapsed = Math.max(0, currentTime - startTime);
    const progress = Math.min(1, elapsed / actualDuration);
    // Ease-Out Cubic: 物理阻尼曲線
    const ease = 1 - Math.pow(1 - progress, 3);
    const nextAppliedOffset = distance * ease;
    const deltaStep = nextAppliedOffset - prevAppliedOffset;
    prevAppliedOffset = nextAppliedOffset;

    // 採用相對增量推進，避免以過時的絕對座標覆寫瀏覽器 Scroll Anchoring 補償
    if (Math.abs(deltaStep) > 0) {
      if (isWin) {
        window.scrollBy({ top: deltaStep, behavior: 'instant' as ScrollBehavior });
      } else {
        (target as HTMLElement).scrollTop += deltaStep;
      }
    }

    if (progress < 1) {
      activeScrollRafId = requestAnimationFrame(step);
    } else {
      activeScrollRafId = null;
      currentTargetTop = null;
    }
  }

  activeScrollRafId = requestAnimationFrame(step);
}

/**
 * 具有物理阻尼感之 Ease-Out Cubic 水平平滑捲動引擎
 * 與垂直捲動動畫完全獨立，支援 <code> / <pre> 等橫向捲動容器平滑接續
 */
export function animateHorizontalScrollTo(
  target: HTMLElement,
  targetLeft: number,
  duration?: number
): void {
  const now = performance.now();
  const isContinuous = now - lastHorizontalScrollInvokeTime < 240;
  lastHorizontalScrollInvokeTime = now;

  const defaultDuration = cursorStore.getState().advanced?.scrollDurationMs ?? 320;
  const actualDuration =
    typeof duration === 'number'
      ? duration
      : (isContinuous ? Math.min(180, defaultDuration * 0.6) : defaultDuration);

  const currentPos = target.scrollLeft;
  const startLeft = (isContinuous && currentTargetLeft !== null && Math.abs(currentTargetLeft - currentPos) < 120)
    ? currentTargetLeft
    : currentPos;

  const maxScroll = Math.max(0, target.scrollWidth - target.clientWidth);
  const clampedTarget = Math.max(0, Math.min(maxScroll, targetLeft));
  const distance = clampedTarget - startLeft;

  const isSmooth = cursorStore.getState().effects?.smoothScroll ?? true;
  if (!isSmooth || Math.abs(distance) < 1) {
    cancelActiveHorizontalScroll();
    target.scrollLeft = clampedTarget;
    return;
  }

  cancelActiveHorizontalScroll();
  currentTargetLeft = clampedTarget;
  const startTime = performance.now();
  let prevAppliedOffset = 0;

  function step(currentTime: number) {
    const elapsed = Math.max(0, currentTime - startTime);
    const progress = Math.min(1, elapsed / actualDuration);
    const ease = 1 - Math.pow(1 - progress, 3);
    const nextAppliedOffset = distance * ease;
    const deltaStep = nextAppliedOffset - prevAppliedOffset;
    prevAppliedOffset = nextAppliedOffset;

    if (Math.abs(deltaStep) > 0) {
      target.scrollLeft += deltaStep;
    }

    if (progress < 1) {
      activeHorizontalScrollRafId = requestAnimationFrame(step);
    } else {
      // 動畫結束時若目標貼齊最左或最右邊界，精準歸位避免子像素累加殘留 1px 誤差
      if (clampedTarget === 0 || clampedTarget === maxScroll) {
        target.scrollLeft = clampedTarget;
      }
      activeHorizontalScrollRafId = null;
      currentTargetLeft = null;
    }
  }

  activeHorizontalScrollRafId = requestAnimationFrame(step);
}

/**
 * 尋找最近的可捲動容器元素
 */
export function getScrollParent(node: Node | null, containerRoot?: HTMLElement): HTMLElement | null {
  let el = node instanceof HTMLElement ? node : node?.parentElement;
  while (el && el !== document.body && el !== document.documentElement) {
    try {
      const style = window.getComputedStyle(el);
      const overflowY = style.overflowY;
      if ((overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 10) {
        return el;
      }
    } catch {
      // 忽略跨域樣式讀取異常
    }
    el = el.parentElement;
  }

  // 若指定了 containerRoot，向上查找滾動容器
  if (containerRoot) {
    let p: HTMLElement | null = containerRoot;
    while (p && p !== document.body && p !== document.documentElement) {
      try {
        const style = window.getComputedStyle(p);
        const overflowY = style.overflowY;
        if (overflowY === 'auto' || overflowY === 'scroll') {
          return p;
        }
      } catch { }
      p = p.parentElement;
    }
  }

  return null;
}

export interface ViewportMetrics {
  scrollParent: HTMLElement | null;
  scrollTarget: HTMLElement | Window | null;
  viewHeight: number;
  parentTop: number;
  currentScroll: number;
}

/**
 * 取得當前節點所在之視口環境度量（自適應瀏覽器縮放與 visualViewport）
 */
export function getViewportMetrics(node: Node | null, containerRoot?: HTMLElement): ViewportMetrics {
  const scrollParent = getScrollParent(node, containerRoot);
  const viewHeight = scrollParent
    ? scrollParent.clientHeight
    : (window.visualViewport?.height ?? window.innerHeight);
  const parentTop = scrollParent
    ? scrollParent.getBoundingClientRect().top
    : (window.visualViewport?.offsetTop ?? 0);
  const currentScroll = scrollParent
    ? scrollParent.scrollTop
    : (window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0);
  const scrollTarget = scrollParent || (containerRoot ? null : window);

  return {
    scrollParent,
    scrollTarget,
    viewHeight,
    parentTop,
    currentScroll
  };
}

/**
 * 尋找最近的可水平捲動容器元素（如 <pre>、<code> 或橫向表格外層）
 */
export function getHorizontalScrollParent(node: Node | null, containerRoot?: HTMLElement): HTMLElement | null {
  let el = node instanceof HTMLElement ? node : node?.parentElement;
  while (el && el !== document.body && el !== document.documentElement) {
    try {
      const style = window.getComputedStyle(el);
      const overflowX = style.overflowX;
      if ((overflowX === 'auto' || overflowX === 'scroll') && el.scrollWidth > el.clientWidth + 2) {
        return el;
      }
    } catch {
      // 忽略跨域樣式讀取異常
    }
    if (containerRoot && el === containerRoot) {
      break;
    }
    el = el.parentElement;
  }
  return null;
}

export interface HorizontalViewportMetrics {
  scrollParent: HTMLElement;
  viewWidth: number;
  parentLeft: number;
  currentScrollLeft: number;
}

/**
 * 取得當前節點所在之水平可捲動容器度量
 */
export function getHorizontalViewportMetrics(
  node: Node | null,
  containerRoot?: HTMLElement
): HorizontalViewportMetrics | null {
  const scrollParent = getHorizontalScrollParent(node, containerRoot);
  if (!scrollParent) return null;

  return {
    scrollParent,
    viewWidth: scrollParent.clientWidth,
    parentLeft: scrollParent.getBoundingClientRect().left,
    currentScrollLeft: scrollParent.scrollLeft
  };
}
