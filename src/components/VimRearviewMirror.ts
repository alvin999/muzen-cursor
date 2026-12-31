import { cursorStore, CursorState, CursorRect, REARVIEW_DEFAULT_HEIGHT } from '../core/cursorStore';
import { THEME_PALETTES } from './VimCursorOverlay';
import { LOCALES } from '../i18n/locales';

/**
 * 翻頁回溯後照鏡 HUD (Rearview Mirror HUD)
 * 當觸發大幅度半頁跳轉 (u/d) 或全文跳轉時，像車用後照鏡般優雅浮現剛才出發點的真實畫面局部截圖，
 * 並在畫面上精準標記出發時游標停駐的位置，讓讀者大腦一眼對齊視覺記憶，徹底消除認知阻礙。
 */
export class VimRearviewMirror {
  private static readonly AUTO_HIDE_MS = 5000;
  private static readonly HOVER_LEAVE_GRACE_MS = 700;
  private static readonly UNPIN_GRACE_MS = 1000;
  private static readonly MIN_INTENTIONAL_HOVER_MS = 150;
  private static readonly DEFAULT_HEIGHT = REARVIEW_DEFAULT_HEIGHT;
  private static readonly MIN_HEIGHT = 60;
  private static readonly MAX_HEIGHT_RATIO = 0.7;

  private container: HTMLElement;
  private headerEl: HTMLElement;
  private titleGroupEl: HTMLElement;
  private titleLabel: HTMLElement;
  private sectionBadge: HTMLElement;
  private actionsEl: HTMLElement;
  private statusHintEl: HTMLElement;
  private pinBtn: HTMLButtonElement;
  private closeBtn: HTMLButtonElement;
  private contentEl: HTMLElement;
  private canvasEl: HTMLCanvasElement;
  private canvasCtx: CanvasRenderingContext2D | null;
  private resizeHandleEl: HTMLElement;
  private resizeHandleBarEl: HTMLElement;
  private progressBarEl: HTMLElement;

  private unsubscribe: (() => void) | null = null;
  private hideTimer: number | null = null;
  private countdownEndAt = 0;
  private pausedRemainingMs = 0;
  private hoveredAt = 0;
  private lastTimestamp = 0;
  private lastDirection: 'up' | 'down' = 'down';
  private lastScrollY: number | null = null;
  private isShown = false;
  private isHiding = false;
  private isHovered = false;
  private isPinned = false;
  private currentHeight = VimRearviewMirror.DEFAULT_HEIGHT;
  private isResizing = false;
  private resizeStartY = 0;
  private resizeStartHeight = 0;
  private resizePointerId: number | null = null;
  private currentImageObj: HTMLImageElement | null = null;
  private isCurrentImageLoaded = false;
  private currentCursorRect: CursorRect | null = null;
  private currentDpr = 1;
  private isShowingCanvas = false;

  private readonly onPointerEnter: () => void;
  private readonly onPointerLeave: () => void;
  private readonly onPinClick: (e: MouseEvent) => void;
  private readonly onCloseClick: (e: MouseEvent) => void;
  private readonly onJumpBackClick: (e: MouseEvent) => void;
  private readonly onResizePointerDown: (e: PointerEvent) => void;
  private readonly onResizePointerMove: (e: PointerEvent) => void;
  private readonly onResizePointerUp: (e: PointerEvent) => void;
  private readonly onResizeDoubleClick: (e: MouseEvent) => void;

  constructor() {
    this.container = document.createElement('div');
    this.container.className = 'muzen-rearview-mirror';

    this.headerEl = document.createElement('div');
    this.headerEl.className = 'muzen-rearview-header';

    this.titleGroupEl = document.createElement('div');
    this.titleGroupEl.className = 'muzen-rearview-title-group';

    const initialState = cursorStore.getState();
    const initialDict = this.getDict(initialState);

    this.titleLabel = document.createElement('span');
    this.titleLabel.className = 'muzen-rearview-title';
    this.titleLabel.textContent = `🪞 ${initialDict.rearviewTitle}`;

    this.sectionBadge = document.createElement('span');
    this.sectionBadge.className = 'muzen-rearview-section';
    this.sectionBadge.style.display = 'none';

    this.titleGroupEl.appendChild(this.titleLabel);
    this.titleGroupEl.appendChild(this.sectionBadge);

    // 右側狀態提示與操作按鈕
    this.actionsEl = document.createElement('div');
    this.actionsEl.className = 'muzen-rearview-actions';

    this.statusHintEl = document.createElement('span');
    this.statusHintEl.className = 'muzen-rearview-hint';

    this.pinBtn = document.createElement('button');
    this.pinBtn.type = 'button';
    this.pinBtn.className = 'muzen-rearview-btn';
    this.pinBtn.title = initialDict.rearviewPinTitle;
    this.pinBtn.textContent = '📌 p';

    this.closeBtn = document.createElement('button');
    this.closeBtn.type = 'button';
    this.closeBtn.className = 'muzen-rearview-btn';
    this.closeBtn.title = initialDict.rearviewCloseTitle;
    this.closeBtn.textContent = '✕';

    this.actionsEl.appendChild(this.statusHintEl);
    this.actionsEl.appendChild(this.pinBtn);
    this.actionsEl.appendChild(this.closeBtn);

    this.headerEl.appendChild(this.titleGroupEl);
    this.headerEl.appendChild(this.actionsEl);

    // 畫面截圖局部預覽 Canvas
    this.canvasEl = document.createElement('canvas');
    this.canvasEl.className = 'muzen-rearview-canvas';
    this.canvasCtx = this.canvasEl.getContext('2d');

    // 文字備援容器
    this.contentEl = document.createElement('div');
    this.contentEl.className = 'muzen-rearview-content';

    // 底部 2px 自動關閉倒數進度條
    this.progressBarEl = document.createElement('div');
    this.progressBarEl.className = 'muzen-rearview-progress';

    // 釘選模式底部高度拖曳調整手把（不記憶高度，每次皆從預設高度開始）
    this.resizeHandleEl = document.createElement('div');
    this.resizeHandleEl.className = 'muzen-rearview-resize-handle';
    this.resizeHandleEl.title = initialDict.rearviewResizeTitle;

    this.resizeHandleBarEl = document.createElement('div');
    this.resizeHandleBarEl.className = 'muzen-rearview-resize-bar';
    this.resizeHandleEl.appendChild(this.resizeHandleBarEl);

    this.container.appendChild(this.headerEl);
    this.container.appendChild(this.canvasEl);
    this.container.appendChild(this.contentEl);
    this.container.appendChild(this.resizeHandleEl);
    this.container.appendChild(this.progressBarEl);

    // 綁定滑鼠 Hover 與按鈕互動
    this.onPointerEnter = () => this.handlePointerEnter();
    this.onPointerLeave = () => this.handlePointerLeave();
    this.onPinClick = (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const nextPinned = !this.isPinned;
      cursorStore.setState({ isRearviewPinned: nextPinned });
    };
    this.onCloseClick = (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      cursorStore.setState({
        isRearviewOpen: false,
        isRearviewPinned: false,
        rearviewNotice: null
      });
    };
    this.onJumpBackClick = (e: MouseEvent) => {
      if (this.lastScrollY === null) return;
      e.preventDefault();
      e.stopPropagation();
      const targetY = this.lastScrollY;
      cursorStore.setState({
        isRearviewOpen: false,
        isRearviewPinned: false,
        rearviewNotice: null
      });
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    };

    this.onResizePointerDown = (e: PointerEvent) => this.handleResizePointerDown(e);
    this.onResizePointerMove = (e: PointerEvent) => this.handleResizePointerMove(e);
    this.onResizePointerUp = (e: PointerEvent) => this.handleResizePointerUp(e);
    this.onResizeDoubleClick = (e: MouseEvent) => {
      if (!this.isShowingCanvas) return;
      e.preventDefault();
      e.stopPropagation();
      this.currentHeight = VimRearviewMirror.DEFAULT_HEIGHT;
      this.redrawCurrentSnapshot();
    };

    this.canvasEl.title = initialDict.rearviewJumpBackTitle;
    this.contentEl.title = initialDict.rearviewJumpBackTitle;

    this.container.addEventListener('pointerenter', this.onPointerEnter);
    this.container.addEventListener('pointerleave', this.onPointerLeave);
    this.pinBtn.addEventListener('click', this.onPinClick);
    this.closeBtn.addEventListener('click', this.onCloseClick);
    this.canvasEl.addEventListener('click', this.onJumpBackClick);
    this.contentEl.addEventListener('click', this.onJumpBackClick);
    this.resizeHandleEl.addEventListener('pointerdown', this.onResizePointerDown);
    this.resizeHandleEl.addEventListener('pointermove', this.onResizePointerMove);
    this.resizeHandleEl.addEventListener('pointerup', this.onResizePointerUp);
    this.resizeHandleEl.addEventListener('pointercancel', this.onResizePointerUp);
    this.resizeHandleEl.addEventListener('dblclick', this.onResizeDoubleClick);

    this.applyStyles();
    this.bindStore();
  }

  public getElement(): HTMLElement {
    return this.container;
  }

  private resolveTheme(state: CursorState) {
    const themeKey = state.theme || 'gruvbox-dark';
    const palette = (state.autoTheme && state.dynamicPalette)
      ? state.dynamicPalette
      : (THEME_PALETTES[themeKey] || THEME_PALETTES['gruvbox-dark']);
    const isLight = state.autoTheme
      ? state.detectedPageTheme === 'light'
      : (themeKey === 'gruvbox-light' || themeKey === 'intellij-light');
    return { palette, isLight };
  }

  private applyStyles(): void {
    // 容器基礎樣式 (頂部滿版寬度、沉浸毛玻璃膠囊面板，維持與網頁 1:1 水平相對位置)
    this.container.style.position = 'fixed';
    this.container.style.top = '0';
    this.container.style.left = '0';
    this.container.style.right = '0';
    this.container.style.width = '100%';
    this.container.style.maxWidth = 'none';
    this.container.style.padding = '8px 0 10px 0';
    this.container.style.boxSizing = 'border-box';
    this.container.style.pointerEvents = 'none';
    this.container.style.zIndex = '2147483647';
    this.container.style.display = 'none';
    this.container.style.opacity = '0';
    this.container.style.borderRadius = '0 0 14px 14px';
    this.container.style.overflow = 'hidden';
    this.container.style.backdropFilter = 'blur(20px)';
    this.container.style.setProperty('-webkit-backdrop-filter', 'blur(20px)');
    this.container.style.fontFamily = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang TC", "Microsoft JhengHei", sans-serif';
    this.container.style.transition = 'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.24s ease';

    // 頂部徽章標籤欄
    this.headerEl.style.display = 'flex';
    this.headerEl.style.alignItems = 'center';
    this.headerEl.style.justifyContent = 'space-between';
    this.headerEl.style.gap = '8px';
    this.headerEl.style.padding = '0 16px';
    this.headerEl.style.marginBottom = '6px';

    this.titleGroupEl.style.display = 'flex';
    this.titleGroupEl.style.alignItems = 'center';
    this.titleGroupEl.style.gap = '8px';
    this.titleGroupEl.style.minWidth = '0';

    this.titleLabel.style.fontSize = '11px';
    this.titleLabel.style.fontWeight = '600';
    this.titleLabel.style.letterSpacing = '0.4px';
    this.titleLabel.style.whiteSpace = 'nowrap';

    this.sectionBadge.style.fontSize = '10.5px';
    this.sectionBadge.style.padding = '1px 6px';
    this.sectionBadge.style.borderRadius = '4px';
    this.sectionBadge.style.maxWidth = '360px';
    this.sectionBadge.style.whiteSpace = 'nowrap';
    this.sectionBadge.style.overflow = 'hidden';
    this.sectionBadge.style.textOverflow = 'ellipsis';

    this.actionsEl.style.display = 'flex';
    this.actionsEl.style.alignItems = 'center';
    this.actionsEl.style.gap = '6px';
    this.actionsEl.style.flexShrink = '0';

    this.statusHintEl.style.fontSize = '10.5px';
    this.statusHintEl.style.letterSpacing = '0.2px';
    this.statusHintEl.style.whiteSpace = 'nowrap';

    const styleBtn = (btn: HTMLButtonElement) => {
      btn.style.appearance = 'none';
      btn.style.border = 'none';
      btn.style.borderRadius = '4px';
      btn.style.padding = '2px 7px';
      btn.style.fontSize = '10.5px';
      btn.style.lineHeight = '1.3';
      btn.style.cursor = 'pointer';
      btn.style.fontFamily = 'inherit';
      btn.style.transition = 'background 0.15s ease, color 0.15s ease, border-color 0.15s ease';
    };
    styleBtn(this.pinBtn);
    styleBtn(this.closeBtn);

    // Canvas 局部快照預覽樣式 (與視窗等寬，不裁切左右邊界)
    this.canvasEl.style.display = 'none';
    this.canvasEl.style.borderRadius = '0';
    this.canvasEl.style.borderLeft = 'none';
    this.canvasEl.style.borderRight = 'none';
    this.canvasEl.style.width = '100%';
    this.canvasEl.style.maxWidth = 'none';
    this.canvasEl.style.height = 'auto';
    this.canvasEl.style.cursor = 'pointer';

    // 句子純文字備援
    this.contentEl.style.padding = '0 16px';
    this.contentEl.style.fontSize = '12.5px';
    this.contentEl.style.lineHeight = '1.45';
    this.contentEl.style.whiteSpace = 'normal';
    this.contentEl.style.wordBreak = 'break-word';
    this.contentEl.style.display = '-webkit-box';
    this.contentEl.style.webkitLineClamp = '2';
    this.contentEl.style.webkitBoxOrient = 'vertical';
    this.contentEl.style.overflow = 'hidden';
    this.contentEl.style.cursor = 'pointer';

    // 底部拖曳調整高度手把（僅在釘選且顯示截圖時出現）
    this.resizeHandleEl.style.position = 'absolute';
    this.resizeHandleEl.style.left = '0';
    this.resizeHandleEl.style.right = '0';
    this.resizeHandleEl.style.bottom = '0';
    this.resizeHandleEl.style.height = '10px';
    this.resizeHandleEl.style.display = 'none';
    this.resizeHandleEl.style.alignItems = 'center';
    this.resizeHandleEl.style.justifyContent = 'center';
    this.resizeHandleEl.style.cursor = 'ns-resize';
    this.resizeHandleEl.style.touchAction = 'none';
    this.resizeHandleEl.style.userSelect = 'none';
    this.resizeHandleEl.style.zIndex = '2';

    this.resizeHandleBarEl.style.width = '36px';
    this.resizeHandleBarEl.style.height = '3px';
    this.resizeHandleBarEl.style.borderRadius = '2px';
    this.resizeHandleBarEl.style.pointerEvents = 'none';
    this.resizeHandleBarEl.style.transition = 'opacity 0.15s ease, width 0.15s ease';

    // 底部 2px 自動關閉倒數進度條
    this.progressBarEl.style.position = 'absolute';
    this.progressBarEl.style.left = '0';
    this.progressBarEl.style.bottom = '0';
    this.progressBarEl.style.height = '2px';
    this.progressBarEl.style.width = '100%';
    this.progressBarEl.style.transformOrigin = 'left center';
    this.progressBarEl.style.pointerEvents = 'none';

    this.applyThemeStyles(cursorStore.getState());
  }

  private applyThemeStyles(state: CursorState): void {
    const { palette, isLight } = this.resolveTheme(state);
    const { r, g, b } = palette.normal;

    this.container.style.background = isLight ? 'rgba(250, 248, 245, 0.92)' : 'rgba(20, 20, 20, 0.92)';
    this.container.style.border = 'none';
    this.container.style.borderBottom = `1px solid rgba(${r}, ${g}, ${b}, ${isLight ? 0.5 : 0.45})`;
    this.container.style.boxShadow = isLight
      ? `0 8px 28px rgba(0, 0, 0, 0.12), 0 0 16px rgba(${r}, ${g}, ${b}, 0.16)`
      : `0 16px 40px rgba(0, 0, 0, 0.65), 0 0 20px rgba(${r}, ${g}, ${b}, 0.22)`;

    this.titleLabel.style.color = `rgba(${r}, ${g}, ${b}, 0.95)`;

    this.sectionBadge.style.background = isLight ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.10)';
    this.sectionBadge.style.color = isLight ? 'rgba(40, 40, 40, 0.85)' : 'rgba(235, 219, 178, 0.85)';

    const canvasBorder = isLight ? '1px solid rgba(0, 0, 0, 0.10)' : '1px solid rgba(255, 255, 255, 0.12)';
    this.canvasEl.style.borderTop = canvasBorder;
    this.canvasEl.style.borderBottom = canvasBorder;
    this.canvasEl.style.boxShadow = isLight ? 'inset 0 0 8px rgba(0, 0, 0, 0.08)' : 'inset 0 0 10px rgba(0, 0, 0, 0.5)';

    this.contentEl.style.color = isLight ? '#282828' : '#fbf1c7';

    this.statusHintEl.style.color = isLight ? 'rgba(60, 60, 60, 0.7)' : 'rgba(235, 219, 178, 0.65)';
    this.progressBarEl.style.background = `rgba(${r}, ${g}, ${b}, ${this.isHovered || this.isPinned ? 0.95 : 0.72})`;

    this.pinBtn.style.border = `1px solid ${this.isPinned ? `rgba(${r}, ${g}, ${b}, 0.75)` : (isLight ? 'rgba(0,0,0,0.14)' : 'rgba(255,255,255,0.16)')}`;
    this.pinBtn.style.background = this.isPinned
      ? `rgba(${r}, ${g}, ${b}, ${isLight ? 0.2 : 0.26})`
      : (isLight ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.08)');
    this.pinBtn.style.color = this.isPinned
      ? `rgba(${r}, ${g}, ${b}, 1)`
      : (isLight ? 'rgba(40, 40, 40, 0.85)' : 'rgba(235, 219, 178, 0.88)');

    this.closeBtn.style.border = `1px solid ${isLight ? 'rgba(0,0,0,0.14)' : 'rgba(255,255,255,0.16)'}`;
    this.closeBtn.style.background = isLight ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.08)';
    this.closeBtn.style.color = isLight ? 'rgba(40, 40, 40, 0.85)' : 'rgba(235, 219, 178, 0.88)';

    this.resizeHandleBarEl.style.background = `rgba(${r}, ${g}, ${b}, ${isLight ? 0.55 : 0.65})`;
  }

  private updateResizeHandleVisibility(): void {
    const visible = this.isShowingCanvas && !this.isHiding;
    this.resizeHandleEl.style.display = visible ? 'flex' : 'none';
    this.resizeHandleBarEl.style.width = this.isResizing ? '52px' : '36px';
    this.resizeHandleBarEl.style.opacity = this.isResizing ? '1' : (this.isPinned ? '0.85' : '0.5');
  }

  private getMaxHeight(): number {
    return Math.max(
      VimRearviewMirror.MIN_HEIGHT,
      Math.floor(window.innerHeight * VimRearviewMirror.MAX_HEIGHT_RATIO)
    );
  }

  private clampHeight(height: number): number {
    const maxByImage = this.isCurrentImageLoaded && this.currentImageObj
      ? Math.floor(this.currentImageObj.naturalHeight / this.currentDpr)
      : this.getMaxHeight();
    const maxH = Math.max(VimRearviewMirror.MIN_HEIGHT, Math.min(this.getMaxHeight(), maxByImage));
    return Math.max(VimRearviewMirror.MIN_HEIGHT, Math.min(maxH, Math.round(height)));
  }

  private handleResizePointerDown(e: PointerEvent): void {
    if (!this.isShowingCanvas || e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    if (!this.isPinned) {
      cursorStore.setState({ isRearviewPinned: true });
    }
    this.isResizing = true;
    this.resizePointerId = e.pointerId;
    this.resizeStartY = e.clientY;
    this.resizeStartHeight = this.currentHeight;
    try {
      this.resizeHandleEl.setPointerCapture(e.pointerId);
    } catch {
      // 忽略部分環境不支援 pointer capture 的例外
    }
    this.updateResizeHandleVisibility();
  }

  private handleResizePointerMove(e: PointerEvent): void {
    if (!this.isResizing || e.pointerId !== this.resizePointerId) return;
    e.preventDefault();
    const deltaY = e.clientY - this.resizeStartY;
    const nextHeight = this.clampHeight(this.resizeStartHeight + deltaY);
    if (nextHeight !== this.currentHeight) {
      this.currentHeight = nextHeight;
      this.redrawCurrentSnapshot();
    }
  }

  private handleResizePointerUp(e: PointerEvent): void {
    if (!this.isResizing) return;
    if (this.resizePointerId !== null && e.pointerId !== this.resizePointerId) return;
    if (this.resizePointerId !== null) {
      try {
        this.resizeHandleEl.releasePointerCapture(this.resizePointerId);
      } catch {
        // 忽略已釋放的情況
      }
    }
    this.isResizing = false;
    this.resizePointerId = null;
    this.updateResizeHandleVisibility();
  }

  private redrawCurrentSnapshot(): void {
    if (!this.isCurrentImageLoaded || !this.currentImageObj || !this.currentCursorRect) return;
    this.drawSnapshotToCanvas(
      this.currentImageObj,
      this.currentCursorRect,
      this.currentDpr,
      cursorStore.getState(),
      this.currentHeight
    );
  }

  private getDict(state: CursorState) {
    return LOCALES[state.locale || 'zh-TW'] || LOCALES['zh-TW'];
  }

  private updateStaticLocaleStrings(state: CursorState): void {
    const dict = this.getDict(state);
    this.pinBtn.title = dict.rearviewPinTitle;
    this.closeBtn.title = dict.rearviewCloseTitle;
    this.resizeHandleEl.title = dict.rearviewResizeTitle;
    this.canvasEl.title = dict.rearviewJumpBackTitle;
    this.contentEl.title = dict.rearviewJumpBackTitle;
  }

  private updateStatusIndicators(state: CursorState): void {
    const dict = this.getDict(state);
    const dirArrow = this.lastDirection === 'up' ? '▲' : '▼';
    const icon = this.isPinned ? '📌' : '🪞';
    this.titleLabel.textContent = `${icon} ${dirArrow} ${dict.rearviewTitle}`;

    if (this.isPinned) {
      this.statusHintEl.textContent = this.isShowingCanvas
        ? dict.rearviewStatusPinnedResize
        : dict.rearviewStatusPinned;
      this.pinBtn.textContent = dict.rearviewUnpinBtn;
    } else if (this.isHovered) {
      this.statusHintEl.textContent = dict.rearviewStatusPaused;
      this.pinBtn.textContent = dict.rearviewPinBtn;
    } else {
      this.statusHintEl.textContent = '';
      this.pinBtn.textContent = '📌 p';
    }
    this.updateResizeHandleVisibility();
  }

  private clearHideTimer(): void {
    if (this.hideTimer !== null) {
      clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
  }

  private freezeProgressBar(): void {
    this.progressBarEl.style.transition = 'none';
    this.progressBarEl.style.transform = 'scaleX(1)';
  }

  private startAutoHideCountdown(durationMs: number): void {
    this.clearHideTimer();
    if (this.isPinned || this.isHovered || !this.isShown || this.isHiding) {
      this.countdownEndAt = 0;
      this.freezeProgressBar();
      return;
    }

    this.countdownEndAt = Date.now() + durationMs;

    this.progressBarEl.style.transition = 'none';
    this.progressBarEl.style.transform = 'scaleX(1)';
    void this.progressBarEl.offsetWidth; // 強制重繪以重啟進度條動畫
    this.progressBarEl.style.transition = `transform ${durationMs}ms linear`;
    this.progressBarEl.style.transform = 'scaleX(0)';

    this.hideTimer = window.setTimeout(() => {
      this.hide();
    }, durationMs);
  }

  private handlePointerEnter(): void {
    if (!this.isShown || this.isHiding) return;
    if (this.countdownEndAt > 0) {
      this.pausedRemainingMs = Math.max(0, this.countdownEndAt - Date.now());
    }
    this.hoveredAt = Date.now();
    this.isHovered = true;
    this.clearHideTimer();
    this.countdownEndAt = 0;
    this.freezeProgressBar();
    this.updateStatusIndicators(cursorStore.getState());
    this.applyThemeStyles(cursorStore.getState());
  }

  private handlePointerLeave(): void {
    if (!this.isHovered) return;
    const hoverDurationMs = this.hoveredAt > 0 ? (Date.now() - this.hoveredAt) : 0;
    this.hoveredAt = 0;
    this.isHovered = false;
    this.updateStatusIndicators(cursorStore.getState());
    this.applyThemeStyles(cursorStore.getState());
    if (this.isShown && !this.isHiding && !this.isPinned) {
      // 懸停過短 (< 150ms) 視為假性 pointerenter/leave 或誤掃，保留剩餘倒數；真的有停留觀看則維持乾脆的 700ms 收合
      const resumeMs = hoverDurationMs < VimRearviewMirror.MIN_INTENTIONAL_HOVER_MS
        ? Math.max(VimRearviewMirror.HOVER_LEAVE_GRACE_MS, this.pausedRemainingMs)
        : VimRearviewMirror.HOVER_LEAVE_GRACE_MS;
      this.pausedRemainingMs = 0;
      this.startAutoHideCountdown(resumeMs);
    }
  }

  private bindStore(): void {
    this.unsubscribe = cursorStore.subscribe((state: CursorState) => {
      this.render(state);
    });
  }

  private render(state: CursorState): void {
    const notice = state.rearviewNotice;
    const isEnabled = state.effects?.rearviewMirror !== false;

    if (!isEnabled || !notice) {
      if (this.isShown && !this.isHiding && !notice) {
        this.hide();
      }
      return;
    }

    if (notice.timestamp !== this.lastTimestamp) {
      this.lastTimestamp = notice.timestamp;
      this.isPinned = Boolean(state.isRearviewPinned);
      this.show(notice, state);
      return;
    }

    if (this.isShown && !this.isHiding) {
      this.updateStaticLocaleStrings(state);
      // 同步鍵盤 (p) 或按鈕觸發的釘選狀態變更
      const nextPinned = Boolean(state.isRearviewPinned);
      if (nextPinned !== this.isPinned) {
        this.isPinned = nextPinned;
        this.updateStatusIndicators(state);
        this.applyThemeStyles(state);
        if (this.isPinned) {
          this.clearHideTimer();
          this.countdownEndAt = 0;
          this.pausedRemainingMs = 0;
          this.freezeProgressBar();
        } else if (!this.isHovered) {
          this.pausedRemainingMs = 0;
          this.startAutoHideCountdown(VimRearviewMirror.UNPIN_GRACE_MS);
        }
        return;
      }

      // 語系、主題或智慧調色盤變更時即時更新外觀與文案
      this.updateStatusIndicators(state);
      this.applyThemeStyles(state);
    }
  }

  private show(
    notice: NonNullable<CursorState['rearviewNotice']>,
    state: CursorState
  ): void {
    const cropH = VimRearviewMirror.DEFAULT_HEIGHT;
    const dirtyTop = notice.snapshotDirtyTop || 0;
    const cropY = notice.cursorRect
      ? Math.max(0, Math.min(window.innerHeight - cropH, (notice.cursorRect.y + notice.cursorRect.height / 2) - cropH / 2))
      : 0;
    // 若待裁切區落入舊後照鏡的污染範圍，直接不反應 (保留目前狀態，避免切換成突兀的純文字或產生鏡中鏡)
    if (notice.snapshotUrl && notice.cursorRect && dirtyTop > 0 && cropY < dirtyTop) {
      return;
    }

    this.clearHideTimer();
    this.isHiding = false;
    this.isResizing = false;
    this.resizePointerId = null;
    this.currentHeight = VimRearviewMirror.DEFAULT_HEIGHT;
    this.countdownEndAt = 0;
    this.pausedRemainingMs = 0;
    this.hoveredAt = 0;
    this.lastDirection = notice.direction;
    this.lastScrollY = typeof notice.scrollY === 'number' ? notice.scrollY : null;

    const hasSnapshot = Boolean(notice.snapshotUrl && notice.cursorRect && this.canvasCtx);
    this.isShowingCanvas = hasSnapshot;

    this.updateStaticLocaleStrings(state);
    this.updateStatusIndicators(state);
    this.applyThemeStyles(state);

    if (notice.sectionTitle && notice.sectionTitle.trim().length > 0) {
      this.sectionBadge.textContent = `§ ${notice.sectionTitle.trim()}`;
      this.sectionBadge.style.display = 'inline-block';
    } else {
      this.sectionBadge.style.display = 'none';
    }

    // 頂部滿版對齊，維持與視窗 1:1 水平位置；展開期間允許 Hover 與點擊操作
    this.container.style.top = '0';
    this.container.style.bottom = 'auto';
    this.container.style.pointerEvents = 'auto';
    this.container.style.transform = 'translate3d(0, -16px, 0)';

    this.container.style.display = 'block';
    this.container.style.opacity = '0';

    if (hasSnapshot && notice.snapshotUrl && notice.cursorRect) {
      this.contentEl.style.display = 'none';
      this.canvasEl.style.display = 'block';
      this.renderSnapshot(notice.snapshotUrl, notice.cursorRect, notice.devicePixelRatio || 1, state);
    } else {
      // 僅在完全沒有可用快照時退回文字摘要
      this.currentImageObj = null;
      this.isCurrentImageLoaded = false;
      this.currentCursorRect = null;
      this.canvasEl.style.display = 'none';
      this.contentEl.style.display = '-webkit-box';
      this.contentEl.textContent = notice.text;
    }

    void this.container.offsetWidth; // 強制重繪

    this.container.style.opacity = '1';
    this.container.style.transform = 'translate3d(0, 0, 0)';
    this.isShown = true;

    if (!state.isRearviewOpen) {
      cursorStore.setState({ isRearviewOpen: true });
    }

    // 若未釘選且未滑鼠懸停，常駐 5000ms 後優雅向上滑出淡出
    this.startAutoHideCountdown(VimRearviewMirror.AUTO_HIDE_MS);
  }

  /**
   * 將快照中游標上下周圍的真實網頁畫面裁切繪製至 Canvas（與視窗等寬以維持 1:1 水平相對位置），並標註游標外框
   */
  private renderSnapshot(
    snapshotUrl: string,
    cursorRect: CursorRect,
    dpr: number,
    state: CursorState
  ): void {
    const img = new Image();
    this.currentImageObj = img;
    this.isCurrentImageLoaded = false;
    this.currentCursorRect = cursorRect;
    this.currentDpr = dpr;
    img.onload = () => {
      if (this.currentImageObj !== img || !this.canvasCtx) return;
      this.isCurrentImageLoaded = true;
      this.currentHeight = this.clampHeight(this.currentHeight);
      this.drawSnapshotToCanvas(img, cursorRect, dpr, state, this.currentHeight);
    };
    img.src = snapshotUrl;
  }

  private drawSnapshotToCanvas(
    img: HTMLImageElement,
    cursorRect: CursorRect,
    dpr: number,
    state: CursorState,
    requestedHeight: number
  ): void {
    if (!this.canvasCtx) return;

    const canvas = this.canvasEl;
    const ctx = this.canvasCtx;

    // 預覽視窗尺寸 (CSS 像素，與視窗等寬)
    const targetW = this.container.clientWidth || window.innerWidth;
    const imgHeightCss = img.naturalHeight / dpr;
    const targetH = Math.max(1, Math.min(requestedHeight, Math.floor(imgHeightCss)));

    // Canvas 真實物理像素
    canvas.width = targetW * dpr;
    canvas.height = targetH * dpr;
    canvas.style.width = `${targetW}px`;
    canvas.style.height = `${targetH}px`;

    ctx.save();
    ctx.scale(dpr, dpr);

    // 來源截圖像素座標 (img 物理像素 = 視窗 CSS 像素 * dpr)
    const cursorX = cursorRect.x;
    const cursorY = cursorRect.y;
    const cursorW = cursorRect.width;
    const cursorH = cursorRect.height;

    // 水平方向不裁切 (srcCropX = 0)，確保與網頁維持 1:1 相對位置；僅垂直以游標為中心截取
    const srcCropX = 0;
    const maxCropY = Math.max(0, Math.min(window.innerHeight, imgHeightCss) - targetH);
    let srcCropY = (cursorY + cursorH / 2) - targetH / 2;
    srcCropY = Math.max(0, Math.min(maxCropY, srcCropY));

    // 轉換成圖片物理像素
    const sx = srcCropX * dpr;
    const sy = srcCropY * dpr;
    const sw = Math.min(img.naturalWidth, targetW * dpr);
    const sh = Math.min(img.naturalHeight - sy, targetH * dpr);
    const drawW = sw / dpr;
    const drawH = sh / dpr;

    // 繪製截圖局部
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, drawW, drawH);

    // 在裁切畫面上繪製「剛才游標所在的位置與高亮外框」
    const markX = cursorX - srcCropX;
    const markY = cursorY - srcCropY;

    // 取得當前主題色與明暗狀態
    const { palette, isLight } = this.resolveTheme(state);
    const cursorColor = palette.normal.hex;

    // 1. 繪製半透明文字高亮底色
    ctx.fillStyle = cursorColor;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(markX - 2, markY - 1, cursorW + 4, cursorH + 2);

    // 2. 繪製精緻的游標邊框
    ctx.globalAlpha = 0.95;
    ctx.strokeStyle = cursorColor;
    ctx.lineWidth = 2;
    ctx.strokeRect(markX - 2, markY - 1, cursorW + 4, cursorH + 2);

    // 3. 在兩側加上柔和暗角 (Vignette) 依明暗主題自動適配
    const vignetteRgb = isLight ? '250, 248, 245' : '20, 20, 20';
    const grad = ctx.createLinearGradient(0, 0, targetW, 0);
    grad.addColorStop(0, `rgba(${vignetteRgb}, 0.35)`);
    grad.addColorStop(0.06, `rgba(${vignetteRgb}, 0)`);
    grad.addColorStop(0.94, `rgba(${vignetteRgb}, 0)`);
    grad.addColorStop(1, `rgba(${vignetteRgb}, 0.35)`);
    ctx.fillStyle = grad;
    ctx.globalAlpha = 1.0;
    ctx.fillRect(0, 0, targetW, targetH);

    ctx.restore();
  }

  private hide(): void {
    this.clearHideTimer();
    this.isHiding = true;
    this.isHovered = false;
    this.isPinned = false;
    this.isResizing = false;
    this.resizePointerId = null;
    this.isShowingCanvas = false;
    this.currentHeight = VimRearviewMirror.DEFAULT_HEIGHT;
    this.updateResizeHandleVisibility();
    this.countdownEndAt = 0;
    this.pausedRemainingMs = 0;
    this.hoveredAt = 0;
    // 收合動畫一開始就切回 none，避免擋到網頁頂部導覽列
    this.container.style.pointerEvents = 'none';
    this.freezeProgressBar();

    const cur = cursorStore.getState();
    if (cur.isRearviewOpen || cur.isRearviewPinned) {
      cursorStore.setState({ isRearviewOpen: false, isRearviewPinned: false });
    }

    this.container.style.opacity = '0';
    this.container.style.transform = 'translate3d(0, -16px, 0)';

    this.hideTimer = window.setTimeout(() => {
      this.container.style.display = 'none';
      this.isShown = false;
      this.isHiding = false;
      this.hideTimer = null;
    }, 260);
  }

  public destroy(): void {
    this.clearHideTimer();
    this.container.removeEventListener('pointerenter', this.onPointerEnter);
    this.container.removeEventListener('pointerleave', this.onPointerLeave);
    this.pinBtn.removeEventListener('click', this.onPinClick);
    this.closeBtn.removeEventListener('click', this.onCloseClick);
    this.canvasEl.removeEventListener('click', this.onJumpBackClick);
    this.contentEl.removeEventListener('click', this.onJumpBackClick);
    this.resizeHandleEl.removeEventListener('pointerdown', this.onResizePointerDown);
    this.resizeHandleEl.removeEventListener('pointermove', this.onResizePointerMove);
    this.resizeHandleEl.removeEventListener('pointerup', this.onResizePointerUp);
    this.resizeHandleEl.removeEventListener('pointercancel', this.onResizePointerUp);
    this.resizeHandleEl.removeEventListener('dblclick', this.onResizeDoubleClick);
    if (this.unsubscribe) {
      this.unsubscribe();
      this.unsubscribe = null;
    }
    this.container.remove();
  }
}
