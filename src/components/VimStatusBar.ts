import { cursorStore, CursorState } from '../core/cursorStore';
import { LOCALES } from '../i18n/locales';
import { detectPageSmartInfo } from '../utils/themeDetector';
import { THEME_PALETTES } from './VimCursorOverlay';

/**
 * 底部沉浸式 Vim 狀態列 (Shadow DOM 內部渲染)
 * 支援全主題色彩聯動、微型進度條與智慧防遮擋幽靈模式
 */
export class VimStatusBar {
  private element: HTMLElement;
  private menuEl: HTMLElement;
  private modeEl: HTMLElement;
  private pendingEl: HTMLElement;
  private sectionEl: HTMLElement;
  private linkEl: HTMLElement;
  private infoEl: HTMLElement;
  private unsubscribe: (() => void) | null = null;
  private mouseMoveHandler: ((e: MouseEvent) => void) | null = null;
  private contextMenuHandler: ((e: MouseEvent) => void) | null = null;
  private mouseEnterHandler: (() => void) | null = null;
  private mouseLeaveHandler: (() => void) | null = null;
  private outsideClickHandler: ((e: MouseEvent) => void) | null = null;
  private escapeKeyHandler: ((e: KeyboardEvent) => void) | null = null;
  private dismissHandler: (() => void) | null = null;
  private isMouseNearby: boolean = false;
  private isCursorNearby: boolean = false;
  private isHovered: boolean = false;
  private isMenuOpen: boolean = false;

  constructor() {
    this.element = document.createElement('div');
    this.element.className = 'muzen-status-bar';

    this.menuEl = document.createElement('div');
    this.menuEl.className = 'muzen-status-menu';
    this.menuEl.setAttribute('role', 'menu');

    this.modeEl = document.createElement('span');
    this.modeEl.className = 'muzen-mode-badge';

    this.pendingEl = document.createElement('span');
    this.pendingEl.className = 'muzen-pending-badge';

    this.sectionEl = document.createElement('span');
    this.sectionEl.className = 'muzen-section-badge';

    this.linkEl = document.createElement('span');
    this.linkEl.className = 'muzen-link-badge';

    this.infoEl = document.createElement('span');
    this.infoEl.className = 'muzen-info-badge';

    this.element.appendChild(this.modeEl);
    this.element.appendChild(this.pendingEl);
    this.element.appendChild(this.sectionEl);
    this.element.appendChild(this.linkEl);
    this.element.appendChild(this.infoEl);

    this.applyStyles();
    this.applyMenuStyles();
    this.setupAntiObstruction();
    this.setupContextMenu();
    this.bindStore();
  }

  public getElement(): HTMLElement {
    return this.element;
  }

  public getMenuElement(): HTMLElement {
    return this.menuEl;
  }

  private applyStyles(): void {
    this.element.style.position = 'fixed';
    this.element.style.bottom = '16px';
    this.element.style.right = '20px';
    this.element.style.zIndex = '2147483646';
    this.element.style.display = 'flex';
    this.element.style.alignItems = 'center';
    this.element.style.gap = '8px';
    this.element.style.fontFamily = 'monospace, ui-monospace, SFMono-Regular, Menlo, Consolas';
    this.element.style.fontSize = '12px';
    this.element.style.lineHeight = '1';
    this.element.style.padding = '5px 12px 6px 12px';
    this.element.style.borderRadius = '5px';
    this.element.style.backdropFilter = 'blur(8px)';
    (this.element.style as any).webkitBackdropFilter = 'blur(8px)';
    this.element.style.pointerEvents = 'none';
    this.element.style.cursor = 'default';
    this.element.style.userSelect = 'none';
    this.element.style.opacity = '0';
    this.element.style.transition = 'opacity 0.25s cubic-bezier(0.16, 1, 0.3, 1), transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease, border-color 0.2s ease';
    this.element.style.transform = 'translateY(4px)';

    this.modeEl.style.fontWeight = 'bold';
    this.modeEl.style.letterSpacing = '1px';
    this.modeEl.style.transition = 'color 0.2s ease';

    this.pendingEl.style.display = 'none';
    this.pendingEl.style.padding = '1px 5px';
    this.pendingEl.style.borderRadius = '3px';
    this.pendingEl.style.fontSize = '11px';
    this.pendingEl.style.fontWeight = 'bold';
    this.pendingEl.style.lineHeight = '1';
    this.pendingEl.style.letterSpacing = '0.5px';
    this.pendingEl.style.transition = 'color 0.2s ease, background-color 0.2s ease';

    this.sectionEl.style.display = 'none';
    this.sectionEl.style.opacity = '0.7';
    this.sectionEl.style.fontSize = '11px';
    this.sectionEl.style.maxWidth = '160px';
    this.sectionEl.style.whiteSpace = 'nowrap';
    this.sectionEl.style.overflow = 'hidden';
    this.sectionEl.style.textOverflow = 'ellipsis';
    this.sectionEl.style.transition = 'color 0.2s ease, opacity 0.2s ease';

    this.linkEl.style.display = 'none';
    this.linkEl.style.padding = '1px 6px';
    this.linkEl.style.borderRadius = '3px';
    this.linkEl.style.fontSize = '11px';
    this.linkEl.style.fontWeight = 'bold';
    this.linkEl.style.lineHeight = '1';
    this.linkEl.style.letterSpacing = '0.5px';
    this.linkEl.style.maxWidth = '180px';
    this.linkEl.style.whiteSpace = 'nowrap';
    this.linkEl.style.overflow = 'hidden';
    this.linkEl.style.textOverflow = 'ellipsis';
    this.linkEl.style.transition = 'color 0.2s ease, background-color 0.2s ease';

    this.infoEl.style.opacity = '0.75';
    this.infoEl.style.transition = 'color 0.2s ease, opacity 0.2s ease';
  }

  private applyMenuStyles(): void {
    this.menuEl.style.position = 'fixed';
    this.menuEl.style.bottom = '48px';
    this.menuEl.style.right = '20px';
    this.menuEl.style.minWidth = '200px';
    this.menuEl.style.zIndex = '2147483647';
    this.menuEl.style.display = 'none';
    this.menuEl.style.flexDirection = 'column';
    this.menuEl.style.padding = '4px 0';
    this.menuEl.style.borderRadius = '8px';
    this.menuEl.style.fontFamily = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    this.menuEl.style.fontSize = '12px';
    this.menuEl.style.lineHeight = '1.4';
    this.menuEl.style.backdropFilter = 'blur(12px)';
    (this.menuEl.style as any).webkitBackdropFilter = 'blur(12px)';
    this.menuEl.style.pointerEvents = 'auto';
    this.menuEl.style.userSelect = 'none';
    this.menuEl.style.opacity = '0';
    this.menuEl.style.transform = 'translateY(6px) scale(0.97)';
    this.menuEl.style.transition = 'opacity 0.14s cubic-bezier(0.16, 1, 0.3, 1), transform 0.14s cubic-bezier(0.16, 1, 0.3, 1)';
  }

  private setupContextMenu(): void {
    this.contextMenuHandler = (e: MouseEvent) => {
      const state = cursorStore.getState();
      if ((!state.enabled && !state.statusNotice) || state.showStatusBar === false || state.isExcluded) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      if (this.isMenuOpen) {
        this.closeMenu();
      } else {
        this.openMenu(state);
      }
    };

    this.mouseEnterHandler = () => {
      this.isHovered = true;
      this.updateVisibility(cursorStore.getState());
    };

    this.mouseLeaveHandler = () => {
      this.isHovered = false;
      this.updateVisibility(cursorStore.getState());
    };

    this.element.addEventListener('contextmenu', this.contextMenuHandler);
    this.element.addEventListener('mouseenter', this.mouseEnterHandler);
    this.element.addEventListener('mouseleave', this.mouseLeaveHandler);

    // 防止在自訂選單上按右鍵再次彈出瀏覽器預設選單
    this.menuEl.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      e.stopPropagation();
    });
  }

  private openMenu(state: CursorState): void {
    this.isMenuOpen = true;
    this.renderMenu(state);
    this.menuEl.style.display = 'flex';
    // 強制 reflow 以觸發進場動畫
    void this.menuEl.offsetHeight;
    this.menuEl.style.opacity = '1';
    this.menuEl.style.transform = 'translateY(0) scale(1)';
    this.updateVisibility(state);

    this.outsideClickHandler = (e: MouseEvent) => {
      const path = e.composedPath ? e.composedPath() : [];
      if (!path.includes(this.menuEl) && !path.includes(this.element)) {
        this.closeMenu();
      }
    };
    this.escapeKeyHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        this.closeMenu();
      }
    };
    this.dismissHandler = () => {
      this.closeMenu();
    };

    window.addEventListener('mousedown', this.outsideClickHandler, true);
    window.addEventListener('keydown', this.escapeKeyHandler, true);
    window.addEventListener('blur', this.dismissHandler);
    window.addEventListener('scroll', this.dismissHandler, { passive: true });
  }

  private closeMenu(): void {
    if (!this.isMenuOpen) return;
    this.isMenuOpen = false;
    this.menuEl.style.opacity = '0';
    this.menuEl.style.transform = 'translateY(6px) scale(0.97)';
    this.menuEl.style.display = 'none';

    if (this.outsideClickHandler) {
      window.removeEventListener('mousedown', this.outsideClickHandler, true);
      this.outsideClickHandler = null;
    }
    if (this.escapeKeyHandler) {
      window.removeEventListener('keydown', this.escapeKeyHandler, true);
      this.escapeKeyHandler = null;
    }
    if (this.dismissHandler) {
      window.removeEventListener('blur', this.dismissHandler);
      window.removeEventListener('scroll', this.dismissHandler);
      this.dismissHandler = null;
    }

    this.updateVisibility(cursorStore.getState());
  }

  private renderMenu(state: CursorState): void {
    const themeKey = state.theme || 'gruvbox-dark';
    const palette = (state.autoTheme && state.dynamicPalette)
      ? state.dynamicPalette
      : (THEME_PALETTES[themeKey] || THEME_PALETTES['gruvbox-dark']);
    const isLight = state.autoTheme
      ? state.detectedPageTheme === 'light'
      : (themeKey === 'gruvbox-light' || themeKey === 'intellij-light');
    const dict = LOCALES[state.locale || 'zh-TW'] || LOCALES['zh-TW'];

    if (isLight) {
      this.menuEl.style.background = 'rgba(248, 246, 242, 0.96)';
      this.menuEl.style.border = '1px solid rgba(0, 0, 0, 0.14)';
      this.menuEl.style.boxShadow = '0 10px 28px rgba(0, 0, 0, 0.14)';
      this.menuEl.style.color = '#282828';
    } else {
      this.menuEl.style.background = 'rgba(28, 29, 36, 0.95)';
      this.menuEl.style.border = '1px solid rgba(255, 255, 255, 0.14)';
      this.menuEl.style.boxShadow = '0 12px 32px rgba(0, 0, 0, 0.48), 0 0 0 1px rgba(255, 255, 255, 0.04)';
      this.menuEl.style.color = '#ebdbb2';
    }

    const hoverBg = isLight ? 'rgba(0, 0, 0, 0.07)' : 'rgba(255, 255, 255, 0.10)';
    const dividerColor = isLight ? 'rgba(0, 0, 0, 0.10)' : 'rgba(255, 255, 255, 0.10)';
    const accentColor = palette.normal.hex;

    const addDivider = () => {
      const sep = document.createElement('div');
      sep.style.height = '1px';
      sep.style.margin = '4px 8px';
      sep.style.background = dividerColor;
      this.menuEl.appendChild(sep);
    };

    const addItem = (
      label: string,
      onClick: () => void,
      options?: { checked?: boolean; disabled?: boolean; danger?: boolean }
    ) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.setAttribute('role', 'menuitem');
      item.style.display = 'flex';
      item.style.alignItems = 'center';
      item.style.justifyContent = 'space-between';
      item.style.gap = '12px';
      item.style.width = '100%';
      item.style.padding = '7px 12px';
      item.style.border = 'none';
      item.style.background = 'transparent';
      item.style.color = options?.danger ? '#fb4934' : 'inherit';
      item.style.fontFamily = 'inherit';
      item.style.fontSize = '12px';
      item.style.textAlign = 'left';
      item.style.cursor = options?.disabled ? 'not-allowed' : 'pointer';
      item.style.opacity = options?.disabled ? '0.45' : '1';
      item.style.transition = 'background-color 0.1s ease';
      item.disabled = Boolean(options?.disabled);

      const textSpan = document.createElement('span');
      textSpan.textContent = label;
      item.appendChild(textSpan);

      if (typeof options?.checked === 'boolean') {
        const checkSpan = document.createElement('span');
        checkSpan.textContent = options.checked ? '✓' : '';
        checkSpan.style.color = accentColor;
        checkSpan.style.fontWeight = 'bold';
        checkSpan.style.minWidth = '14px';
        checkSpan.style.textAlign = 'center';
        item.appendChild(checkSpan);
      }

      if (!options?.disabled) {
        item.addEventListener('mouseenter', () => {
          item.style.backgroundColor = hoverBg;
        });
        item.addEventListener('mouseleave', () => {
          item.style.backgroundColor = 'transparent';
        });
        item.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.closeMenu();
          onClick();
        });
      }

      this.menuEl.appendChild(item);
    };

    const getController = () => (window as unknown as {
      __MUZEN_CONTROLLER__?: {
        toggle: (forceEnabled?: boolean) => boolean;
        refreshLocalTheme: () => void;
      };
    }).__MUZEN_CONTROLLER__;

    this.menuEl.innerHTML = '';

    // 1. 淺層休眠 / 喚醒游標 (狀態列常駐，適合雙向切換)
    if (state.visible) {
      addItem(dict.statusMenuLightSleep, () => {
        cursorStore.setState({ visible: false, isJumpMenuOpen: false });
        cursorStore.showStatusNotice(dict.noticeLightSleep, 1500);
      });
    } else {
      addItem(dict.statusMenuWakeCursor, () => {
        const controller = getController();
        if (controller) {
          controller.toggle(true);
        } else {
          cursorStore.setState({ enabled: true, visible: true });
        }
      });
    }

    // 2. 深層休眠 (獨立單向動作，隱藏游標與狀態列)
    addItem(dict.statusMenuDeepSleep, () => {
      const controller = getController();
      if (controller) {
        controller.toggle(false);
      } else {
        cursorStore.setState({ enabled: false, visible: false, isJumpMenuOpen: false });
        cursorStore.showStatusNotice(dict.noticeDeepSleep, 1800);
      }
    });

    addDivider();

    // 3. 進階狀態列切換
    const isAdvanced = state.showAdvancedStatusBar !== false;
    addItem(dict.statusMenuAdvancedBar, () => {
      const next = !isAdvanced;
      cursorStore.setState({ showAdvancedStatusBar: next });
      if (typeof chrome !== 'undefined' && chrome.storage?.sync) {
        chrome.storage.sync.set({ muzen_show_advanced_status_bar: next });
      }
    }, { checked: isAdvanced });

    // 4. 智慧感應主題切換
    const isAutoTheme = Boolean(state.autoTheme);
    addItem(dict.autoThemeLabel, () => {
      const next = !isAutoTheme;
      const smartInfo = detectPageSmartInfo();
      cursorStore.setState({
        autoTheme: next,
        detectedPageTheme: smartInfo.theme,
        dynamicPalette: smartInfo.palette,
        localDynamicPalette: null,
        detectedBgRgb: smartInfo.bgRgb
      });
      getController()?.refreshLocalTheme();
      if (typeof chrome !== 'undefined' && chrome.storage?.sync) {
        chrome.storage.sync.set({ muzen_auto_theme: next });
      }
    }, { checked: isAutoTheme });

    // 5. 隱藏狀態列
    addItem(dict.statusMenuHideBar, () => {
      cursorStore.setState({ showStatusBar: false });
      cursorStore.showStatusNotice(dict.noticeStatusBarHidden, 2200);
      if (typeof chrome !== 'undefined' && chrome.storage?.sync) {
        chrome.storage.sync.set({ muzen_show_status_bar: false });
      }
    });

    addDivider();

    // 6. 停用 / 恢復此網站 (排除名單)
    const hostname = window.location.hostname.trim().toLowerCase();
    const excludeLabel = state.isExcluded ? dict.statusMenuRestoreSite : dict.statusMenuExcludeSite;
    addItem(excludeLabel, () => {
      if (!hostname) return;
      if (typeof chrome === 'undefined' || !chrome.storage?.sync) return;
      chrome.storage.sync.get(['muzen_excluded_sites'], (res) => {
        const list: string[] = Array.isArray(res.muzen_excluded_sites) ? res.muzen_excluded_sites : [];
        const normalized = list.map((item) => item.trim().toLowerCase()).filter(Boolean);
        const alreadyExcluded = normalized.some((p) => hostname === p || hostname.endsWith('.' + p));
        let nextList: string[];
        let nextExcluded: boolean;

        if (alreadyExcluded) {
          nextList = list.filter((item) => {
            const p = item.trim().toLowerCase();
            return !(hostname === p || hostname.endsWith('.' + p));
          });
          nextExcluded = false;
        } else {
          nextList = [...list, hostname];
          nextExcluded = true;
        }

        chrome.storage.sync.set({ muzen_excluded_sites: nextList });
        cursorStore.setState({ isExcluded: nextExcluded, visible: !nextExcluded && cursorStore.getState().visible });
        if (nextExcluded) {
          cursorStore.showStatusNotice(dict.noticeSiteExcluded, 1800);
        }
      });
    }, { disabled: !hostname });

    // 7. 開啟完整設定頁
    addItem(dict.statusMenuOpenOptions, () => {
      if (typeof chrome !== 'undefined' && chrome.runtime?.sendMessage) {
        chrome.runtime.sendMessage({ type: 'OPEN_OPTIONS_PAGE' });
      }
    });
  }

  /**
   * 智慧防遮擋機制 (Anti-Obstruction Ghost Mode)
   * 當滑鼠靠近右下角角落時，狀態列自動降低不透明度為 0.15 幽靈模式，避免遮擋底層內文或功能按鈕
   */
  private setupAntiObstruction(): void {
    this.mouseMoveHandler = (e: MouseEvent) => {
      const thresholdX = window.innerWidth - 220;
      const thresholdY = window.innerHeight - 80;
      const near = e.clientX >= thresholdX && e.clientY >= thresholdY;

      if (near !== this.isMouseNearby) {
        this.isMouseNearby = near;
        this.updateVisibility(cursorStore.getState());
      }
    };
    window.addEventListener('mousemove', this.mouseMoveHandler, { passive: true });
  }

  private applyThemeStyles(state: CursorState): void {
    const isLight = state.autoTheme
      ? state.detectedPageTheme === 'light'
      : (state.theme === 'gruvbox-light' || state.theme === 'intellij-light');

    if (isLight) {
      this.element.style.background = 'rgba(248, 246, 242, 0.92)';
      this.element.style.border = '1px solid rgba(0, 0, 0, 0.12)';
      this.element.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.08)';
      this.element.style.color = '#282828';
    } else {
      this.element.style.background = 'rgba(25, 26, 32, 0.88)';
      this.element.style.border = '1px solid rgba(255, 255, 255, 0.14)';
      this.element.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.38)';
      this.element.style.color = '#ebdbb2';
    }
  }

  private updateVisibility(state: CursorState): void {
    // 若有臨時操作通知 (如深層休眠 / 隱藏狀態列 / 加入排除名單 Toast)，優先短暫浮現展示給使用者
    if (state.statusNotice) {
      const barInteractive = state.enabled && state.showStatusBar !== false && !state.isExcluded;
      this.element.style.pointerEvents = barInteractive ? 'auto' : 'none';
      this.element.style.opacity = '1';
      this.element.style.transform = 'translateY(0)';
      return;
    }

    if (!state.enabled || state.showStatusBar === false || state.isExcluded) {
      this.element.style.pointerEvents = 'none';
      this.element.style.opacity = '0';
      this.element.style.transform = 'translateY(4px)';
      if (this.isMenuOpen) {
        this.closeMenu();
      }
      return;
    }

    this.element.style.pointerEvents = 'auto';

    // 滑鼠直接懸停於狀態列或選單開啟期間，維持完全不透明以方便互動
    if (this.isHovered || this.isMenuOpen) {
      this.element.style.opacity = '1';
      this.element.style.transform = 'translateY(0)';
      return;
    }

    // 當鍵盤游標座標進入右下角區域時，同樣自動幽靈淡出
    this.isCursorNearby = Boolean(
      state.visible &&
      state.rect &&
      state.rect.x > window.innerWidth - 240 &&
      state.rect.y > window.innerHeight - 90
    );

    if (this.isMouseNearby || this.isCursorNearby) {
      this.element.style.opacity = '0.15';
      this.element.style.transform = 'translateY(0)';
      return;
    }

    this.element.style.opacity = '1';
    this.element.style.transform = 'translateY(0)';
  }

  private bindStore(): void {
    this.unsubscribe = cursorStore.subscribe((state: CursorState) => {
      this.render(state);
    });
  }

  private render(state: CursorState): void {
    this.updateVisibility(state);
    if (!state.statusNotice && (!state.enabled || state.showStatusBar === false || state.isExcluded)) {
      return;
    }

    const themeKey = state.theme || 'gruvbox-dark';
    const palette = (state.autoTheme && state.dynamicPalette)
      ? state.dynamicPalette
      : (THEME_PALETTES[themeKey] || THEME_PALETTES['gruvbox-dark']);
    this.applyThemeStyles(state);

    // 優先顯示臨時操作通知 (如 yank 複製回饋、深層休眠 / 喚醒提示 Toast)
    if (state.statusNotice) {
      this.pendingEl.style.display = 'none';
      this.sectionEl.style.display = 'none';
      this.linkEl.style.display = 'none';
      this.modeEl.textContent = 'MUZEN';
      this.modeEl.style.color = palette.normal.hex;
      this.infoEl.textContent = state.statusNotice;
      this.infoEl.style.opacity = '1';
      this.infoEl.style.color = palette.normal.hex;
      return;
    }

    const progress = Math.max(0, Math.min(100, Math.round(state.readingProgress)));
    const isLight = state.autoTheme
      ? state.detectedPageTheme === 'light'
      : (themeKey === 'gruvbox-light' || themeKey === 'intellij-light');
    const isAdvanced = state.showAdvancedStatusBar !== false;

    if (!state.visible) {
      this.pendingEl.style.display = 'none';
      this.sectionEl.style.display = 'none';
      this.linkEl.style.display = 'none';
      this.modeEl.textContent = 'MUZEN';
      this.modeEl.style.color = palette.normal.hex;
      const dict = LOCALES[state.locale || 'zh-TW'] || LOCALES['zh-TW'];
      this.infoEl.textContent = dict.statusStartPrompt;
      return;
    }

    // 即時按鍵緩衝區微章 (如次數前綴 5 或雙鍵等待 g, ')
    if (state.pendingKeys) {
      this.pendingEl.style.display = 'inline-block';
      this.pendingEl.textContent = state.pendingKeys;
      this.pendingEl.style.color = palette.visual.hex;
      this.pendingEl.style.backgroundColor = isLight ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.14)';
    } else {
      this.pendingEl.style.display = 'none';
    }

    // 當前章節標題麵包屑 (§ 章節名，僅在進階狀態列模式下呈現)
    if (isAdvanced && state.currentSectionTitle) {
      this.sectionEl.style.display = 'inline-block';
      this.sectionEl.textContent = `§ ${state.currentSectionTitle}`;
      this.sectionEl.title = state.currentSectionTitle;
    } else {
      this.sectionEl.style.display = 'none';
    }

    if (state.mode === 'VISUAL_LINE') {
      this.modeEl.textContent = '-- VISUAL LINE --';
      this.modeEl.style.color = '#d3869b'; // Gruvbox Purple / Magenta
    } else if (state.mode === 'VISUAL') {
      this.modeEl.textContent = '-- VISUAL --';
      this.modeEl.style.color = palette.visual.hex;
    } else {
      this.modeEl.textContent = '-- NORMAL --';
      this.modeEl.style.color = palette.normal.hex;
    }

    const dict = LOCALES[state.locale || 'zh-TW'] || LOCALES['zh-TW'];

    // 游標停留在圖片/媒體或超連結時呈現對應提示微章
    if (state.isMediaTarget && state.mediaInfo) {
      this.linkEl.style.display = 'inline-block';
      const w = state.mediaInfo.naturalWidth || state.mediaInfo.width;
      const h = state.mediaInfo.naturalHeight || state.mediaInfo.height;
      const dim = w > 0 && h > 0 ? ` ${w}×${h}` : '';
      const hasZoom = state.mediaInfo.tagName === 'IMG' && !!state.mediaInfo.src;
      this.linkEl.textContent = `🖼 ${state.mediaInfo.tagName}${dim}${hasZoom ? ' · Enter 放大' : ''}`;
      this.linkEl.title = state.mediaInfo.alt ? `${state.mediaInfo.alt}\n[Enter: 放大檢視]` : '[Enter: 放大檢視]';
      this.linkEl.style.color = '#d3869b';
      this.linkEl.style.backgroundColor = isLight ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.14)';
    } else if (state.hoveredLinkUrl) {
      this.linkEl.style.display = 'inline-block';
      this.linkEl.textContent = `🔗 ${dict.statusLinkBadge || 'Link'}`;
      this.linkEl.title = `${state.hoveredLinkUrl}\n[Enter: 開啟 | Ctrl+Enter: 新分頁]`;
      this.linkEl.style.color = '#83a598';
      this.linkEl.style.backgroundColor = isLight ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.14)';
    } else {
      this.linkEl.style.display = 'none';
    }

    this.infoEl.style.color = '';
    this.infoEl.style.opacity = '0.75';

    // 若處於選取模式且具備選取統計資訊，顯示選取字數或行數
    if ((state.mode === 'VISUAL' || state.mode === 'VISUAL_LINE') && state.selectionStats) {
      if (state.mode === 'VISUAL_LINE') {
        const linesText = dict.statusLinesCount.replace('{count}', String(state.selectionStats.lines));
        this.infoEl.textContent = `[${linesText}]`;
      } else {
        const charsText = dict.statusCharsCount.replace('{count}', String(state.selectionStats.chars));
        this.infoEl.textContent = `[${charsText}]`;
      }
      return;
    }

    // 長文閱讀進度 (進階模式額外顯示剩餘時間估算，例如 [45% · 剩 ~3 分鐘])
    const minLeft = state.estimatedMinutesLeft;
    if (isAdvanced && typeof minLeft === 'number' && minLeft > 0) {
      const timeLeftText = minLeft < 1
        ? dict.statusLessMinute
        : dict.statusMinutesLeft.replace('{min}', String(minLeft));
      this.infoEl.textContent = `[${progress}% · ${timeLeftText}]`;
    } else {
      this.infoEl.textContent = `[${progress}%]`;
    }
  }

  public destroy(): void {
    this.closeMenu();
    if (this.mouseMoveHandler) {
      window.removeEventListener('mousemove', this.mouseMoveHandler);
      this.mouseMoveHandler = null;
    }
    if (this.contextMenuHandler) {
      this.element.removeEventListener('contextmenu', this.contextMenuHandler);
      this.contextMenuHandler = null;
    }
    if (this.mouseEnterHandler) {
      this.element.removeEventListener('mouseenter', this.mouseEnterHandler);
      this.mouseEnterHandler = null;
    }
    if (this.mouseLeaveHandler) {
      this.element.removeEventListener('mouseleave', this.mouseLeaveHandler);
      this.mouseLeaveHandler = null;
    }
    if (this.unsubscribe) {
      this.unsubscribe();
      this.unsubscribe = null;
    }
    this.menuEl.remove();
    this.element.remove();
  }
}
