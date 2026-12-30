import {
  AdvancedConfig,
  DEFAULT_ADVANCED_CONFIG,
  CursorTheme,
  CursorShape,
  TrailStyle,
  resolveTrailStyle,
  cursorStore,
  KeyActionId,
  KeybindingsConfig,
  DEFAULT_KEYBINDINGS,
  mergeKeybindings,
  formatKeyCombo,
  JumpMode
} from '../src/core/cursorStore';
import { initCursorHost } from '../src/content/hostElement';
import { CursorController } from '../src/core/cursorController';
import { LOCALES, Locale, Translations, detectDefaultLocale } from '../src/i18n/locales';
import { generateSmartCursorPalette, SmartThemePalette } from '../src/utils/themeDetector';
import { ConfigSnapshot } from '../src/core/configSchema';
import { initAiAssistantPanel, AiAssistantPanelHandle } from './aiAssistantPanel';

/**
 * Muzen Cursor 進階設定頁面互動邏輯 (全面接入真實 VimCursorOverlay 與 CursorController)
 */

let currentConfig: AdvancedConfig = { ...DEFAULT_ADVANCED_CONFIG };
let currentKeybindings: KeybindingsConfig = {
  ...DEFAULT_KEYBINDINGS,
  bindings: { ...DEFAULT_KEYBINDINGS.bindings }
};
let recordingActionId: KeyActionId | null = null;
let currentLocale: Locale = 'zh-TW';
let toastTimer: number | null = null;
let sandboxTheme: CursorTheme = 'gruvbox-dark';
let sandboxShape: CursorShape = 'block';
let controller: CursorController | null = null;
let currentThickness: number = 1.5;
let currentGlow: number = 0;
let isAutoTheme: boolean = false;
let darkThemeConfig: CursorTheme = 'gruvbox-dark';
let lightThemeConfig: CursorTheme = 'gruvbox-light';
let isSandboxLightBg: boolean = false;
let aiPanelHandle: AiAssistantPanelHandle | null = null;

interface KeyGroupDef {
  groupTitleKey: keyof Translations;
  actions: Array<{
    id: KeyActionId;
    nameKey: keyof Translations;
    descKey: keyof Translations;
  }>;
}

const KEY_GROUPS: KeyGroupDef[] = [
  {
    groupTitleKey: 'groupSystemKeysTitle',
    actions: [
      { id: 'escape', nameKey: 'actionEscape', descKey: 'descEscape' },
      { id: 'escapeDouble', nameKey: 'actionEscapeDouble', descKey: 'descEscapeDouble' },
      { id: 'toggleCursor', nameKey: 'actionToggleCursor', descKey: 'descToggleCursor' }
    ]
  },
  {
    groupTitleKey: 'groupMoveKeysTitle',
    actions: [
      { id: 'moveLeft', nameKey: 'actionMoveLeft', descKey: 'descMoveLeft' },
      { id: 'moveRight', nameKey: 'actionMoveRight', descKey: 'descMoveRight' },
      { id: 'moveUp', nameKey: 'actionMoveUp', descKey: 'descMoveUp' },
      { id: 'moveDown', nameKey: 'actionMoveDown', descKey: 'descMoveDown' }
    ]
  },
  {
    groupTitleKey: 'groupWordKeysTitle',
    actions: [
      { id: 'wordForward', nameKey: 'actionWordForward', descKey: 'descWordForward' },
      { id: 'wordBackward', nameKey: 'actionWordBackward', descKey: 'descWordBackward' },
      { id: 'wordEnd', nameKey: 'actionWordEnd', descKey: 'descWordEnd' },
      { id: 'lineStart', nameKey: 'actionLineStart', descKey: 'descLineStart' },
      { id: 'lineFirstNonBlank', nameKey: 'actionLineFirstNonBlank', descKey: 'descLineFirstNonBlank' },
      { id: 'lineEnd', nameKey: 'actionLineEnd', descKey: 'descLineEnd' }
    ]
  },
  {
    groupTitleKey: 'groupPageKeysTitle',
    actions: [
      { id: 'halfPageDown', nameKey: 'actionHalfPageDown', descKey: 'descHalfPageDown' },
      { id: 'halfPageUp', nameKey: 'actionHalfPageUp', descKey: 'descHalfPageUp' },
      { id: 'docStart', nameKey: 'actionDocStart', descKey: 'descDocStart' },
      { id: 'docEnd', nameKey: 'actionDocEnd', descKey: 'descDocEnd' },
      { id: 'flashJump', nameKey: 'actionFlashJump', descKey: 'descFlashJump' },
      { id: 'flashSearch', nameKey: 'actionFlashSearch', descKey: 'descFlashSearch' },
      { id: 'jumpBackLine', nameKey: 'actionJumpBackLine', descKey: 'descJumpBackLine' },
      { id: 'jumpBackExact', nameKey: 'actionJumpBackExact', descKey: 'descJumpBackExact' }
    ]
  },
  {
    groupTitleKey: 'groupVisualKeysTitle',
    actions: [
      { id: 'visualMode', nameKey: 'actionVisualMode', descKey: 'descVisualMode' },
      { id: 'visualLineMode', nameKey: 'actionVisualLineMode', descKey: 'descVisualLineMode' },
      { id: 'yank', nameKey: 'actionYank', descKey: 'descYank' }
    ]
  },
  {
    groupTitleKey: 'groupLinkKeysTitle',
    actions: [
      { id: 'openLink', nameKey: 'actionOpenLink', descKey: 'descOpenLink' },
      { id: 'openLinkNewTab', nameKey: 'actionOpenLinkNewTab', descKey: 'descOpenLinkNewTab' }
    ]
  }
];

function applyLocale(locale: Locale): void {
  currentLocale = locale;
  const dict = LOCALES[locale] || LOCALES['zh-TW'];

  const i18nElements = document.querySelectorAll<HTMLElement>('[data-i18n]');
  i18nElements.forEach((el) => {
    const key = el.getAttribute('data-i18n') as keyof Translations;
    if (key && dict[key]) {
      el.textContent = dict[key];
    }
  });

  const placeholderElements = document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-i18n-placeholder]');
  placeholderElements.forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder') as keyof Translations;
    if (key && dict[key]) {
      el.placeholder = dict[key];
    }
  });

  const resetBtns = document.querySelectorAll<HTMLElement>('.btn-field-reset');
  resetBtns.forEach((btn) => {
    btn.title = dict.resetFieldTooltip;
  });

  const localeSel = document.getElementById('options-locale-select') as HTMLSelectElement | null;
  if (localeSel) {
    localeSel.value = locale;
  }

  const sandboxBgBtn = document.getElementById('sandbox-bg-toggle') as HTMLButtonElement | null;
  if (sandboxBgBtn) {
    sandboxBgBtn.textContent = isSandboxLightBg ? dict.sandboxBgLight : dict.sandboxBgDark;
  }

  renderKeybindingsList();
  aiPanelHandle?.refreshLocale();
}

function showToast(message?: string): void {
  const toast = document.getElementById('save-toast');
  if (!toast) return;
  const dict = LOCALES[currentLocale] || LOCALES['zh-TW'];
  toast.textContent = message || dict.toastUpdated;
  toast.classList.remove('hidden');

  if (toastTimer !== null) clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.add('hidden');
    toastTimer = null;
  }, 2200);
}

interface CustomModalOptions {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'warning' | 'info';
  singleButton?: boolean;
}

let activeModalResolve: ((val: boolean) => void) | null = null;

function showCustomModal(opts: CustomModalOptions): Promise<boolean> {
  return new Promise((resolve) => {
    const backdrop = document.getElementById('custom-modal-backdrop');
    const titleEl = document.getElementById('modal-title');
    const msgEl = document.getElementById('modal-message');
    const iconEl = document.getElementById('modal-icon');
    const btnCancel = document.getElementById('modal-btn-cancel') as HTMLButtonElement | null;
    const btnConfirm = document.getElementById('modal-btn-confirm') as HTMLButtonElement | null;

    if (!backdrop || !titleEl || !msgEl || !iconEl || !btnConfirm || !btnCancel) {
      resolve(opts.singleButton ? true : window.confirm(opts.message));
      return;
    }

    if (activeModalResolve) {
      activeModalResolve(false);
      activeModalResolve = null;
    }
    activeModalResolve = resolve;

    titleEl.textContent = opts.title;
    msgEl.textContent = opts.message;

    const type = opts.type || 'info';
    if (type === 'danger') {
      iconEl.textContent = '⚠️';
      iconEl.className = 'modal-icon modal-icon-danger';
      btnConfirm.className = 'btn btn-danger';
    } else if (type === 'warning') {
      iconEl.textContent = '⚡';
      iconEl.className = 'modal-icon modal-icon-warning';
      btnConfirm.className = 'btn btn-primary';
    } else {
      iconEl.textContent = 'ℹ️';
      iconEl.className = 'modal-icon modal-icon-info';
      btnConfirm.className = 'btn btn-primary';
    }

    const dict = LOCALES[currentLocale] || LOCALES['zh-TW'];
    btnConfirm.textContent = opts.confirmText || (opts.singleButton ? dict.modalBtnGotIt : dict.modalBtnConfirm);

    if (opts.singleButton) {
      btnCancel.style.display = 'none';
    } else {
      btnCancel.style.display = '';
      btnCancel.textContent = opts.cancelText || dict.modalBtnCancel;
    }

    backdrop.classList.remove('hidden');
    if (opts.singleButton) {
      btnConfirm.focus();
    } else {
      btnCancel.focus();
    }
  });
}

function hideCustomModal(result: boolean): void {
  const backdrop = document.getElementById('custom-modal-backdrop');
  if (backdrop) {
    backdrop.classList.add('hidden');
  }
  if (activeModalResolve) {
    activeModalResolve(result);
    activeModalResolve = null;
  }
}

function showCustomConfirm(opts: Omit<CustomModalOptions, 'singleButton'>): Promise<boolean> {
  return showCustomModal({ ...opts, singleButton: false });
}

function showCustomAlert(opts: Omit<CustomModalOptions, 'singleButton' | 'cancelText'>): Promise<void> {
  return showCustomModal({ ...opts, singleButton: true }).then(() => {});
}

function computeSandboxDynamicPalette(): SmartThemePalette {
  const theme = isSandboxLightBg ? 'light' : 'dark';
  const bg = isSandboxLightBg ? { r: 248, g: 249, b: 250 } : { r: 24, g: 26, b: 32 };
  return generateSmartCursorPalette(theme, bg);
}

function applyPageTheme(): void {
  const root = document.body;
  if (isAutoTheme) {
    root.setAttribute('data-theme', 'smart-adaptive');
    root.classList.toggle('theme-light', isSandboxLightBg);
    const dynPalette = computeSandboxDynamicPalette();
    if (dynPalette?.normal?.hex) {
      root.style.setProperty('--accent-orange', dynPalette.normal.hex);
    }
    if (dynPalette?.visual?.hex) {
      root.style.setProperty('--accent-green', dynPalette.visual.hex);
    }
  } else {
    root.classList.toggle('theme-light', sandboxTheme === 'gruvbox-light' || sandboxTheme === 'intellij-light');
    root.style.removeProperty('--accent-orange');
    root.style.removeProperty('--accent-green');
    root.setAttribute('data-theme', sandboxTheme || 'gruvbox-dark');
  }
}

function syncCursorStore(): void {
  const dynamicPalette = isAutoTheme ? computeSandboxDynamicPalette() : undefined;
  cursorStore.setState({
    enabled: true,
    visible: true,
    theme: sandboxTheme,
    autoTheme: isAutoTheme,
    detectedPageTheme: isSandboxLightBg ? 'light' : 'dark',
    dynamicPalette,
    shape: sandboxShape,
    thickness: currentThickness,
    glow: currentGlow,
    advanced: currentConfig,
    keybindings: currentKeybindings
  });
}

type OptionsTabId = 'tab-geometry' | 'tab-physics' | 'tab-effects' | 'tab-keybindings' | 'tab-ai-assistant';

function switchTab(tabId: OptionsTabId): void {
  const tabBtns = document.querySelectorAll<HTMLButtonElement>('.tab-btn');
  tabBtns.forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
  });

  const allPanes: OptionsTabId[] = ['tab-geometry', 'tab-physics', 'tab-effects', 'tab-keybindings', 'tab-ai-assistant'];
  allPanes.forEach((paneId) => {
    const pane = document.getElementById(paneId);
    if (pane) {
      pane.classList.toggle('hidden', paneId !== tabId);
    }
  });

  const hashMap: Record<OptionsTabId, string> = {
    'tab-geometry': '#appearance',
    'tab-physics': '#physics',
    'tab-effects': '#effects',
    'tab-keybindings': '#keybindings',
    'tab-ai-assistant': '#ai'
  };
  window.location.hash = hashMap[tabId] || '#appearance';
}


function applyHashRoute(): void {
  const hash = window.location.hash;
  if (hash === '#keybindings' || hash === '#shortcuts') {
    switchTab('tab-keybindings');
  } else if (hash === '#physics' || hash === '#motion') {
    switchTab('tab-physics');
  } else if (hash === '#effects' || hash === '#trail' || hash === '#overdrive') {
    switchTab('tab-effects');
  } else if (hash === '#ai' || hash === '#assistant') {
    switchTab('tab-ai-assistant');
  } else {
    switchTab('tab-geometry');
  }
}

function getCurrentConfigSnapshot(): ConfigSnapshot {
  return {
    appearance: {
      shape: sandboxShape,
      thickness: currentThickness,
      glow: currentGlow
    },
    advanced: { ...currentConfig },
    effects: { ...cursorStore.getState().effects }
  };
}

function applyConfigSnapshot(snapshot: ConfigSnapshot, toastMessage?: string): void {
  currentConfig = { ...DEFAULT_ADVANCED_CONFIG, ...snapshot.advanced };
  currentThickness = snapshot.appearance.thickness;
  currentGlow = snapshot.appearance.glow;
  sandboxShape = snapshot.appearance.shape;

  const mergedEffects = {
    ...cursorStore.getState().effects,
    ...snapshot.effects
  };
  const style = resolveTrailStyle(mergedEffects);
  const nextEffects = {
    ...mergedEffects,
    trailStyle: style,
    smear: style === 'smear',
    trail: style === 'trail'
  };
  cursorStore.setState({ effects: nextEffects });

  const shapeSel = document.getElementById('sandbox-shape') as HTMLSelectElement | null;
  if (shapeSel) shapeSel.value = sandboxShape;

  const trailStyleSel = document.getElementById('sandbox-trail-style') as HTMLSelectElement | null;
  if (trailStyleSel) trailStyleSel.value = style;

  const rearviewMirrorChk = document.getElementById('opt-rearview-mirror') as HTMLInputElement | null;
  if (rearviewMirrorChk) rearviewMirrorChk.checked = nextEffects.rearviewMirror !== false;

  populateForm(currentConfig);

  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.set(
      {
        muzen_advanced: currentConfig,
        muzen_thickness: currentThickness,
        muzen_glow: currentGlow,
        muzen_shape: sandboxShape,
        muzen_effects: nextEffects
      },
      () => showToast(toastMessage)
    );
  } else {
    localStorage.setItem('muzen_advanced', JSON.stringify(currentConfig));
    localStorage.setItem('muzen_thickness', String(currentThickness));
    localStorage.setItem('muzen_glow', String(currentGlow));
    localStorage.setItem('muzen_shape', sandboxShape);
    localStorage.setItem('muzen_effects', JSON.stringify(nextEffects));
    showToast(toastMessage);
  }

  controller?.moveHorizontal(1);
  setTimeout(() => controller?.moveHorizontal(-1), 220);
  aiPanelHandle?.notifySettingsChanged();
}

function renderKeybindingsList(): void {
  const container = document.getElementById('keybindings-list');
  if (!container) return;

  const dict = LOCALES[currentLocale] || LOCALES['zh-TW'];
  container.innerHTML = '';

  KEY_GROUPS.forEach((group) => {
    const block = document.createElement('div');
    block.className = 'key-group-block';

    const groupTitle = document.createElement('h3');
    groupTitle.className = 'key-group-title';
    groupTitle.textContent = dict[group.groupTitleKey] || String(group.groupTitleKey);
    block.appendChild(groupTitle);

    group.actions.forEach((act) => {
      // 若本地儲存之 bindings 缺少此動作，自動回補預設值，確保新按鍵必定顯示
      if (!currentKeybindings.bindings[act.id] && DEFAULT_KEYBINDINGS.bindings[act.id]) {
        currentKeybindings.bindings[act.id] = { ...DEFAULT_KEYBINDINGS.bindings[act.id] };
      }
      const binding = currentKeybindings.bindings[act.id];
      const row = document.createElement('div');
      row.className = 'keybinding-row';

      const meta = document.createElement('div');
      meta.className = 'keybinding-meta';

      const name = document.createElement('span');
      name.className = 'keybinding-name';
      name.textContent = dict[act.nameKey] || String(act.nameKey);

      const desc = document.createElement('span');
      desc.className = 'keybinding-desc';
      desc.textContent = dict[act.descKey] || String(act.descKey);

      meta.appendChild(name);
      meta.appendChild(desc);

      const actionGroup = document.createElement('div');
      actionGroup.className = 'keybinding-action-group';

      const badge = document.createElement('span');
      badge.className = 'key-badge' + (binding?.enabled ? '' : ' disabled');
      badge.textContent = binding?.enabled ? formatKeyCombo(binding) : dict.keyDisabledText;

      const recordBtn = document.createElement('button');
      recordBtn.type = 'button';
      const isPending = recordingPending?.actionId === act.id;
      recordBtn.className = 'btn-key-record' + ((recordingActionId === act.id || isPending) ? ' recording' : '');
      recordBtn.textContent = isPending
        ? `${recordingPending!.key}...`
        : (recordingActionId === act.id ? dict.recordingKeyPrompt : dict.recordKeyBtn);
      recordBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (recordingActionId === act.id) {
          stopRecording();
        } else {
          startRecording(act.id);
        }
      });

      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'btn-key-clear';
      clearBtn.textContent = binding?.enabled ? dict.clearKeyBtn : (currentLocale === 'en' ? 'Enable' : currentLocale === 'ja' ? '有効' : '啟用');
      clearBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (currentKeybindings.bindings[act.id]) {
          currentKeybindings.bindings[act.id].enabled = !currentKeybindings.bindings[act.id].enabled;
          saveKeybindings();
          renderKeybindingsList();
        }
      });

      actionGroup.appendChild(badge);
      actionGroup.appendChild(recordBtn);
      actionGroup.appendChild(clearBtn);

      row.appendChild(meta);
      row.appendChild(actionGroup);

      block.appendChild(row);
    });

    container.appendChild(block);
  });

  const jumpModeSelect = document.getElementById('jump-mode-select') as HTMLSelectElement | null;
  if (jumpModeSelect) {
    jumpModeSelect.value = currentKeybindings.jumpMode || 'toggle';
  }

  const enableJumpMenuCheckbox = document.getElementById('enable-jump-menu') as HTMLInputElement | null;
  if (enableJumpMenuCheckbox) {
    enableJumpMenuCheckbox.checked = currentKeybindings.enableJumpMenu !== false;
  }

  const horizontalWrapCheckbox = document.getElementById('horizontal-wrap') as HTMLInputElement | null;
  if (horizontalWrapCheckbox) {
    horizontalWrapCheckbox.checked = currentKeybindings.horizontalWrap === true;
  }
}

let recordingPending: {
  actionId: KeyActionId;
  key: string;
  timer: number;
} | null = null;

function startRecording(actionId: KeyActionId): void {
  if (recordingPending) {
    clearTimeout(recordingPending.timer);
    recordingPending = null;
  }
  recordingActionId = actionId;
  renderKeybindingsList();
}

function stopRecording(): void {
  if (recordingPending) {
    clearTimeout(recordingPending.timer);
    recordingPending = null;
  }
  recordingActionId = null;
  renderKeybindingsList();
}

function saveKeybindings(silent = false): void {
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.set({ muzen_keybindings: currentKeybindings }, () => {
      if (!silent) showToast();
    });
  } else {
    localStorage.setItem('muzen_keybindings', JSON.stringify(currentKeybindings));
    if (!silent) showToast();
  }

  cursorStore.setState({ keybindings: currentKeybindings });

  if (typeof chrome !== 'undefined' && chrome.tabs && chrome.tabs.query) {
    chrome.tabs.query({}, (tabs) => {
      tabs.forEach((tab) => {
        if (tab.id) {
          chrome.tabs.sendMessage(tab.id, {
            type: 'SET_KEYBINDINGS',
            keybindings: currentKeybindings
          }).catch(() => {});
        }
      });
    });
  }
}

function handleGlobalRecordingKeyDown(e: KeyboardEvent): void {
  if (!recordingActionId) return;

  if (['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) {
    return;
  }

  e.preventDefault();
  e.stopPropagation();

  const key = e.key;
  const ctrlKey = e.ctrlKey;
  const altKey = e.altKey;
  const shiftKey = e.shiftKey && key.length > 1;
  const metaKey = e.metaKey;
  const hasModifiers = ctrlKey || altKey || metaKey;

  // 1. 若處於等待第二鍵狀態 (連按判定)
  if (recordingPending && recordingPending.actionId === recordingActionId) {
    clearTimeout(recordingPending.timer);
    const prevKey = recordingPending.key;
    recordingPending = null;

    if (prevKey.toLowerCase() === key.toLowerCase() && !hasModifiers) {
      // 成功判定為連按兩次 (例如 gg, '', ``)
      currentKeybindings.bindings[recordingActionId] = {
        key: prevKey,
        ctrlKey: false,
        altKey: false,
        shiftKey: false,
        metaKey: false,
        isDouble: true,
        enabled: true
      };
      recordingActionId = null;
      saveKeybindings(false);
      renderKeybindingsList();
      return;
    }
  }

  // 2. 若為一般單字元鍵 (無修飾鍵)，給予 500ms 等候連按
  if (!hasModifiers && key.length === 1) {
    const actId = recordingActionId;
    const timer = window.setTimeout(() => {
      // 逾時未按第二鍵，判定為單鍵
      if (recordingActionId === actId) {
        currentKeybindings.bindings[actId] = {
          key,
          ctrlKey: false,
          altKey: false,
          shiftKey: false,
          metaKey: false,
          isDouble: false,
          enabled: true
        };
        recordingPending = null;
        recordingActionId = null;
        saveKeybindings(false);
        renderKeybindingsList();
      }
    }, 500);

    recordingPending = {
      actionId: actId,
      key,
      timer
    };
    renderKeybindingsList();
    return;
  }

  // 3. 組合鍵或特殊鍵 (Escape, Arrow 等)，直接儲存為單鍵組合
  currentKeybindings.bindings[recordingActionId] = {
    key,
    ctrlKey,
    altKey,
    shiftKey,
    metaKey,
    isDouble: false,
    enabled: true
  };

  recordingActionId = null;
  saveKeybindings(false);
  renderKeybindingsList();
}

let previewTimer: any = null;
let revertSnapshot: any = null;

function startPreview(key: keyof AdvancedConfig): void {
  stopPreview();

  revertSnapshot = {
    mode: cursorStore.getState().mode,
    effects: { ...cursorStore.getState().effects },
    shape: sandboxShape,
    advanced: { ...currentConfig }
  };

  switch (key) {
    case 'visualBgOpacity':
      controller?.toggleVisualMode();
      controller?.moveHorizontal(1);
      setTimeout(() => controller?.moveHorizontal(1), 150);
      break;

    case 'hollowBgOpacity':
      cursorStore.setState({ shape: 'hollow' });
      controller?.moveHorizontal(1);
      setTimeout(() => controller?.moveHorizontal(-1), 220);
      break;

    case 'blockBgOpacity':
      if (cursorStore.getState().mode === 'VISUAL') controller?.exitVisualMode();
      cursorStore.setState({ shape: 'block' });
      controller?.moveHorizontal(1);
      setTimeout(() => controller?.moveHorizontal(-1), 220);
      break;

    case 'tiltAngleY':
    case 'scaleStretchY':
    case 'scaleSquishX':
      controller?.moveVertical(1);
      previewTimer = setTimeout(() => {
        controller?.moveVertical(-1);
      }, 350);
      break;

    case 'tiltAngleX':
    case 'scaleStretchX':
    case 'scaleSquishY':
    case 'perspective':
      controller?.moveHorizontal(1);
      previewTimer = setTimeout(() => {
        controller?.moveHorizontal(-1);
      }, 300);
      break;

    case 'springOvershoot':
    case 'springDurationMs':
    case 'deformSettleMs':
      controller?.moveWordForward();
      previewTimer = setTimeout(() => {
        controller?.moveHorizontal(-1);
      }, 350);
      break;

    case 'smoothDurationMs':
      cursorStore.setState({
        effects: { smooth: true, bounce: false, smoothScroll: true, breathe: false, blink: false }
      });
      controller?.moveHorizontal(1);
      previewTimer = setTimeout(() => {
        controller?.moveHorizontal(-1);
      }, 300);
      break;

    case 'breatheDuration':
    case 'breathePeakOpacity':
      cursorStore.setState({
        effects: { smooth: true, bounce: true, smoothScroll: true, breathe: true, blink: false }
      });
      break;

    case 'blinkDuration':
      cursorStore.setState({
        effects: { smooth: false, bounce: false, smoothScroll: true, breathe: false, blink: true }
      });
      break;

    case 'moveSettleDelayMs':
      controller?.moveHorizontal(1);
      break;

    case 'scrollDurationMs': {
      // 確保沙盒游標先置頂，隨後向下快速跨行推進觸發 Ease-Out Cubic 平滑自動捲動
      controller?.jumpToDocumentStart();
      setTimeout(() => {
        controller?.moveVertical(6);
      }, 60);

      previewTimer = setTimeout(() => {
        controller?.jumpToDocumentStart();
      }, currentConfig.scrollDurationMs + 450);
      break;
    }

    case 'viewportPaddingBottom': {
      controller?.jumpToDocumentStart();
      setTimeout(() => {
        // 向下推進剛好抵達或跨過底部安全邊距
        controller?.moveVertical(5);
      }, 60);

      previewTimer = setTimeout(() => {
        controller?.jumpToDocumentStart();
      }, 900);
      break;
    }

    case 'viewportPaddingTop': {
      controller?.jumpToDocumentStart();
      setTimeout(() => {
        controller?.moveVertical(6);
      }, 40);

      setTimeout(() => {
        // 往上回移 4 行，逼近或跨過頂部安全邊距，展示頂部緩衝自動回捲
        controller?.moveVertical(-4);
      }, 350);

      previewTimer = setTimeout(() => {
        controller?.jumpToDocumentStart();
      }, 1000);
      break;
    }

    case 'smearStiffness':
    case 'smearTrailingStiffness':
    case 'smearTrailingExponent':
    case 'smearDamping':
    case 'smearDistanceStopAnimating':
    case 'smearMaxLength':
      cursorStore.setState({
        effects: { ...cursorStore.getState().effects, trailStyle: 'smear', smear: true, trail: false }
      });
      controller?.moveVertical(3);
      previewTimer = setTimeout(() => {
        controller?.moveVertical(-3);
      }, 420);
      break;

    case 'trailMode':
    case 'trailCount':
    case 'trailDurationMs':
    case 'trailDecayExponent':
    case 'trailMaxOpacity':
    case 'trailPreserveTrapezoid':
      cursorStore.setState({
        effects: { ...cursorStore.getState().effects, trailStyle: 'trail', trail: true, smear: false }
      });
      controller?.moveVertical(2);
      previewTimer = setTimeout(() => {
        controller?.moveVertical(-2);
      }, 420);
      break;

    case 'laserDurationMs':
    case 'laserWidth':
      cursorStore.setState({
        effects: { ...cursorStore.getState().effects, trailStyle: 'laser', smear: false, trail: false }
      });
      controller?.moveVertical(3);
      previewTimer = setTimeout(() => {
        controller?.moveVertical(-3);
      }, 420);
      break;

    case 'sparkleDensity':
      cursorStore.setState({
        effects: { ...cursorStore.getState().effects, trailStyle: 'sparkle', smear: false, trail: false }
      });
      controller?.moveVertical(3);
      previewTimer = setTimeout(() => {
        controller?.moveVertical(-3);
      }, 420);
      break;

    case 'ribbonDurationMs':
      cursorStore.setState({
        effects: { ...cursorStore.getState().effects, trailStyle: 'ribbon', smear: false, trail: false }
      });
      controller?.moveVertical(2);
      setTimeout(() => controller?.moveHorizontal(6), 90);
      previewTimer = setTimeout(() => {
        controller?.moveVertical(-2);
      }, 420);
      break;

    case 'chargeStepImpulse':
    case 'chargeThreshold':
    case 'chargeDecayMs':
    case 'chargeMaxGlow':
    case 'chargeTrailBoost':
      cursorStore.setState({
        effects: { ...cursorStore.getState().effects, charge: true }
      });
      controller?.moveHorizontal(1);
      setTimeout(() => controller?.moveHorizontal(1), 60);
      setTimeout(() => controller?.moveHorizontal(1), 120);
      previewTimer = setTimeout(() => {
        controller?.moveHorizontal(-3);
      }, 500);
      break;

    default:
      controller?.moveHorizontal(1);
      previewTimer = setTimeout(() => {
        controller?.moveHorizontal(-1);
      }, 250);
      break;
  }
}

function stopPreview(): void {
  if (previewTimer) {
    clearTimeout(previewTimer);
    previewTimer = null;
  }
  if (revertSnapshot) {
    if (revertSnapshot.mode === 'NORMAL' && cursorStore.getState().mode === 'VISUAL') {
      controller?.exitVisualMode();
    }
    cursorStore.setState({
      shape: revertSnapshot.shape,
      effects: revertSnapshot.effects,
      advanced: revertSnapshot.advanced
    });
    revertSnapshot = null;
  }

  // 移開滑鼠時若沙盒有向下捲動，平順返回頂端
  const scrollBox = document.getElementById('sandbox-article-container');
  if (scrollBox && scrollBox.scrollTop > 0) {
    scrollBox.scrollTo({ top: 0, behavior: 'smooth' });
    controller?.jumpToDocumentStart();
  }
}

function initFieldSliders(): void {
  const numberInputs = document.querySelectorAll<HTMLInputElement>('.field-card .input-with-unit input[type="number"][data-key]');
  numberInputs.forEach((input) => {
    const card = input.closest('.field-card');
    if (!card) return;

    let slider = card.querySelector<HTMLInputElement>('input.range-slider');
    if (!slider) {
      const sliderWrapper = document.createElement('div');
      sliderWrapper.className = 'slider-wrapper';
      slider = document.createElement('input');
      slider.type = 'range';
      slider.className = 'range-slider';
      slider.min = input.min || '0';
      slider.max = input.max || '100';
      slider.step = input.step || '1';
      slider.value = input.value;
      sliderWrapper.appendChild(slider);
      card.appendChild(sliderWrapper);

      slider.addEventListener('input', () => {
        if (!slider) return;
        input.value = slider.value;
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
    } else {
      slider.value = input.value;
    }
  });
}

function syncAllSlidersFromInputs(): void {
  const numberInputs = document.querySelectorAll<HTMLInputElement>('.field-card .input-with-unit input[type="number"][data-key]');
  numberInputs.forEach((input) => {
    const card = input.closest('.field-card');
    if (!card) return;
    const slider = card.querySelector<HTMLInputElement>('input.range-slider');
    if (slider) {
      slider.value = input.value;
    }
  });
}

function populateForm(config: AdvancedConfig): void {
  const thicknessInput = document.getElementById('adv-thickness') as HTMLInputElement | null;
  if (thicknessInput) thicknessInput.value = String(currentThickness);
  const glowInput = document.getElementById('adv-glowRadius') as HTMLInputElement | null;
  if (glowInput) glowInput.value = String(currentGlow);

  const inputs = document.querySelectorAll<HTMLInputElement>('input[data-key]');
  inputs.forEach((input) => {
    const key = input.getAttribute('data-key') as keyof AdvancedConfig;
    if (!key) return;
    if (input.type === 'checkbox') {
      input.checked = !!config[key];
    } else if (typeof config[key] === 'number') {
      input.value = String(config[key]);
    }
  });

  const selects = document.querySelectorAll<HTMLSelectElement>('select[data-key]');
  selects.forEach((select) => {
    const key = select.getAttribute('data-key') as keyof AdvancedConfig;
    if (!key) return;
    if (config[key] !== undefined) {
      select.value = String(config[key]);
    }
  });

  initFieldSliders();
  syncAllSlidersFromInputs();
  updateDiagnostics();
  syncCursorStore();
}

function saveConfig(silent = false): void {
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.set({
      muzen_advanced: currentConfig,
      muzen_thickness: currentThickness,
      muzen_glow: currentGlow
    }, () => {
      if (!silent) showToast();
    });
  } else {
    localStorage.setItem('muzen_advanced', JSON.stringify(currentConfig));
    localStorage.setItem('muzen_thickness', String(currentThickness));
    localStorage.setItem('muzen_glow', String(currentGlow));
    if (!silent) showToast();
  }
  updateDiagnostics();
  syncCursorStore();
  aiPanelHandle?.notifySettingsChanged();
}

function loadConfig(): void {
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.get(['muzen_advanced', 'muzen_thickness', 'muzen_glow', 'muzen_theme', 'muzen_auto_theme', 'muzen_dark_theme', 'muzen_light_theme', 'muzen_shape', 'muzen_effects', 'muzen_show_status_bar', 'muzen_show_advanced_status_bar', 'muzen_locale', 'muzen_keybindings', 'muzen_excluded_sites'], (res) => {
      const savedLocale = (res.muzen_locale as Locale) || detectDefaultLocale();
      applyLocale(savedLocale);

      if (typeof res.muzen_thickness === 'number') currentThickness = res.muzen_thickness;
      if (typeof res.muzen_glow === 'number') currentGlow = res.muzen_glow;

      if (res.muzen_advanced && typeof res.muzen_advanced === 'object') {
        currentConfig = { ...DEFAULT_ADVANCED_CONFIG, ...res.muzen_advanced };
      } else {
        currentConfig = { ...DEFAULT_ADVANCED_CONFIG };
      }
      if (typeof res.muzen_auto_theme === 'boolean') isAutoTheme = res.muzen_auto_theme;
      if (res.muzen_dark_theme) darkThemeConfig = res.muzen_dark_theme;
      if (res.muzen_light_theme) lightThemeConfig = res.muzen_light_theme;
      if (res.muzen_theme) sandboxTheme = res.muzen_theme;
      if (res.muzen_shape) sandboxShape = res.muzen_shape;

      currentKeybindings = mergeKeybindings(res.muzen_keybindings);

      const themeSel = document.getElementById('sandbox-theme') as HTMLSelectElement | null;
      if (themeSel) {
        themeSel.value = isAutoTheme ? 'auto' : (res.muzen_theme || sandboxTheme);
      }

      const shapeSel = document.getElementById('sandbox-shape') as HTMLSelectElement | null;
      if (shapeSel && res.muzen_shape) shapeSel.value = res.muzen_shape;

      const trailStyleSel = document.getElementById('sandbox-trail-style') as HTMLSelectElement | null;
      if (res.muzen_effects && typeof res.muzen_effects === 'object') {
        const style = resolveTrailStyle(res.muzen_effects);
        const mergedEffects = {
          ...cursorStore.getState().effects,
          ...res.muzen_effects,
          trailStyle: style,
          smear: style === 'smear',
          trail: style === 'trail'
        };
        cursorStore.setState({ effects: mergedEffects });
        if (trailStyleSel) trailStyleSel.value = style;
        const rearviewMirrorChk = document.getElementById('opt-rearview-mirror') as HTMLInputElement | null;
        if (rearviewMirrorChk) rearviewMirrorChk.checked = mergedEffects.rearviewMirror !== false;
      } else {
        if (trailStyleSel) {
          trailStyleSel.value = resolveTrailStyle(cursorStore.getState().effects);
        }
        const rearviewMirrorChk = document.getElementById('opt-rearview-mirror') as HTMLInputElement | null;
        if (rearviewMirrorChk) rearviewMirrorChk.checked = cursorStore.getState().effects.rearviewMirror !== false;
      }

      // 載入底部狀態列顯示偏好
      const showStatusBar = res.muzen_show_status_bar !== false;
      const showAdvancedStatusBar = res.muzen_show_advanced_status_bar !== false;
      const statusBarChk = document.getElementById('opt-show-status-bar') as HTMLInputElement | null;
      const advStatusBarChk = document.getElementById('opt-show-advanced-status-bar') as HTMLInputElement | null;
      if (statusBarChk) statusBarChk.checked = showStatusBar;
      if (advStatusBarChk) {
        advStatusBarChk.checked = showAdvancedStatusBar;
        advStatusBarChk.disabled = !showStatusBar;
      }
      cursorStore.setState({ showStatusBar, showAdvancedStatusBar });

      // 載入完全停用名單
      const excludedInput = document.getElementById('excluded-sites-input') as HTMLTextAreaElement | null;
      if (excludedInput && Array.isArray(res.muzen_excluded_sites)) {
        excludedInput.value = res.muzen_excluded_sites.join('\n');
      }

      populateForm(currentConfig);
      renderKeybindingsList();
      applyPageTheme();

      applyHashRoute();
      if (false) {
        // no-op
      }
    });
  } else {
    applyLocale(detectDefaultLocale());
    const local = localStorage.getItem('muzen_advanced');
    if (local) {
      try {
        currentConfig = { ...DEFAULT_ADVANCED_CONFIG, ...JSON.parse(local) };
      } catch {
        currentConfig = { ...DEFAULT_ADVANCED_CONFIG };
      }
    }
    const localKeys = localStorage.getItem('muzen_keybindings');
    if (localKeys) {
      try {
        currentKeybindings = mergeKeybindings(JSON.parse(localKeys));
      } catch {
        currentKeybindings = mergeKeybindings();
      }
    }

    const localExcluded = localStorage.getItem('muzen_excluded_sites');
    if (localExcluded) {
      try {
        const parsed = JSON.parse(localExcluded);
        const excludedInput = document.getElementById('excluded-sites-input') as HTMLTextAreaElement | null;
        if (excludedInput && Array.isArray(parsed)) {
          excludedInput.value = parsed.join('\n');
        }
      } catch {}
    }

    const localEffects = localStorage.getItem('muzen_effects');
    if (localEffects) {
      try {
        const parsedEffects = JSON.parse(localEffects);
        if (parsedEffects && typeof parsedEffects === 'object') {
          const style = resolveTrailStyle(parsedEffects);
          const mergedEffects = {
            ...cursorStore.getState().effects,
            ...parsedEffects,
            trailStyle: style,
            smear: style === 'smear',
            trail: style === 'trail'
          };
          cursorStore.setState({ effects: mergedEffects });
          const rearviewMirrorChk = document.getElementById('opt-rearview-mirror') as HTMLInputElement | null;
          if (rearviewMirrorChk) rearviewMirrorChk.checked = mergedEffects.rearviewMirror !== false;
        }
      } catch {}
    }

    populateForm(currentConfig);
    renderKeybindingsList();
    applyPageTheme();

    applyHashRoute();
    if (false) {
      // no-op
    }
  }
}

function updateDiagnostics(): void {
  const diagPersp = document.getElementById('diag-persp');
  const diagTilt = document.getElementById('diag-tilt');
  const diagSettle = document.getElementById('diag-settle');

  if (diagPersp) diagPersp.textContent = `${currentConfig.perspective}px`;
  if (diagTilt) diagTilt.textContent = `${currentConfig.tiltAngleX}° / ${currentConfig.tiltAngleY}°`;
  if (diagSettle) diagSettle.textContent = `${currentConfig.deformSettleMs}ms`;
}

function initEvents(): void {
  // 0. 語言切換選單監聽
  const localeSel = document.getElementById('options-locale-select') as HTMLSelectElement | null;
  if (localeSel) {
    localeSel.addEventListener('change', () => {
      const selected = localeSel.value as Locale;
      applyLocale(selected);
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
        chrome.storage.sync.set({ muzen_locale: selected });
      } else {
        localStorage.setItem('muzen_locale', selected);
      }
    });
  }

  // 跨分頁與 popup 變更即時監聽同步
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.onChanged) {
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== 'sync') return;
      if (changes.muzen_locale && changes.muzen_locale.newValue) {
        applyLocale(changes.muzen_locale.newValue as Locale);
      }
      if (changes.muzen_show_status_bar && typeof changes.muzen_show_status_bar.newValue === 'boolean') {
        const show = changes.muzen_show_status_bar.newValue;
        const statusBarChk = document.getElementById('opt-show-status-bar') as HTMLInputElement | null;
        const advStatusBarChk = document.getElementById('opt-show-advanced-status-bar') as HTMLInputElement | null;
        if (statusBarChk) statusBarChk.checked = show;
        if (advStatusBarChk) advStatusBarChk.disabled = !show;
        cursorStore.setState({ showStatusBar: show });
      }
      if (changes.muzen_show_advanced_status_bar && typeof changes.muzen_show_advanced_status_bar.newValue === 'boolean') {
        const showAdv = changes.muzen_show_advanced_status_bar.newValue;
        const advStatusBarChk = document.getElementById('opt-show-advanced-status-bar') as HTMLInputElement | null;
        if (advStatusBarChk) advStatusBarChk.checked = showAdv;
        cursorStore.setState({ showAdvancedStatusBar: showAdv });
      }
      if (changes.muzen_theme && changes.muzen_theme.newValue) {
        sandboxTheme = changes.muzen_theme.newValue;
        const themeSel = document.getElementById('sandbox-theme') as HTMLSelectElement | null;
        if (themeSel && !isAutoTheme) themeSel.value = sandboxTheme;
        syncCursorStore();
        applyPageTheme();
      }
      if (changes.muzen_auto_theme) {
        isAutoTheme = Boolean(changes.muzen_auto_theme.newValue);
        const themeSel = document.getElementById('sandbox-theme') as HTMLSelectElement | null;
        if (themeSel) {
          themeSel.value = isAutoTheme ? 'auto' : sandboxTheme;
        }
        syncCursorStore();
        applyPageTheme();
      }
      if (changes.muzen_dark_theme) {
        darkThemeConfig = changes.muzen_dark_theme.newValue;
        if (isAutoTheme && !isSandboxLightBg) {
          sandboxTheme = darkThemeConfig;
          const themeSel = document.getElementById('sandbox-theme') as HTMLSelectElement | null;
          if (themeSel) themeSel.value = sandboxTheme;
          syncCursorStore();
          applyPageTheme();
        }
      }
      if (changes.muzen_light_theme) {
        lightThemeConfig = changes.muzen_light_theme.newValue;
        if (isAutoTheme && isSandboxLightBg) {
          sandboxTheme = lightThemeConfig;
          const themeSel = document.getElementById('sandbox-theme') as HTMLSelectElement | null;
          if (themeSel) themeSel.value = sandboxTheme;
          syncCursorStore();
          applyPageTheme();
        }
      }
      if (changes.muzen_shape && changes.muzen_shape.newValue) {
        sandboxShape = changes.muzen_shape.newValue;
        const shapeSel = document.getElementById('sandbox-shape') as HTMLSelectElement | null;
        if (shapeSel) shapeSel.value = sandboxShape;
        syncCursorStore();
      }
      if (changes.muzen_effects && changes.muzen_effects.newValue) {
        const nextEffects = {
          ...cursorStore.getState().effects,
          ...changes.muzen_effects.newValue
        };
        cursorStore.setState({ effects: nextEffects });
        const rearviewMirrorChk = document.getElementById('opt-rearview-mirror') as HTMLInputElement | null;
        if (rearviewMirrorChk) rearviewMirrorChk.checked = nextEffects.rearviewMirror !== false;
      }
      if (changes.muzen_advanced && changes.muzen_advanced.newValue) {
        currentConfig = { ...DEFAULT_ADVANCED_CONFIG, ...changes.muzen_advanced.newValue };
        populateForm(currentConfig);
      }
      if (changes.muzen_keybindings && changes.muzen_keybindings.newValue) {
        currentKeybindings = mergeKeybindings(changes.muzen_keybindings.newValue);
        renderKeybindingsList();
        cursorStore.setState({ keybindings: currentKeybindings });
      }
    });
  }

  // 1. 數值與核取方塊輸入框即時同步
  const inputs = document.querySelectorAll<HTMLInputElement>('input[data-key]');
  inputs.forEach((input) => {
    const handleInput = () => {
      const key = input.getAttribute('data-key') as any;
      if (!key) return;

      const card = input.closest('.field-card');
      const slider = card?.querySelector<HTMLInputElement>('input.range-slider');
      if (slider && slider.value !== input.value) {
        slider.value = input.value;
      }

      if (key === 'thickness') {
        const numVal = parseFloat(input.value);
        if (!isNaN(numVal)) {
          currentThickness = numVal;
          saveConfig(false);
        }
        return;
      }
      if (key === 'glowRadius') {
        const numVal = parseFloat(input.value);
        if (!isNaN(numVal)) {
          currentGlow = numVal;
          saveConfig(false);
        }
        return;
      }

      if (input.type === 'checkbox') {
        (currentConfig as any)[key] = input.checked;
        saveConfig(false);
      } else {
        const numVal = parseFloat(input.value);
        if (!isNaN(numVal)) {
          (currentConfig as any)[key] = numVal;
          saveConfig(false);
        }
      }
    };

    input.addEventListener('input', handleInput);
    input.addEventListener('change', handleInput);
  });

  // 1.1 下拉選單即時同步 (如 trailMode)
  const selects = document.querySelectorAll<HTMLSelectElement>('select[data-key]');
  selects.forEach((select) => {
    select.addEventListener('change', () => {
      const key = select.getAttribute('data-key') as keyof AdvancedConfig;
      if (!key) return;
      (currentConfig as any)[key] = select.value;
      saveConfig(false);
    });
  });

  // 2. 單項重設按鈕
  document.querySelectorAll<HTMLButtonElement>('.btn-field-reset').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-key') as any;
      if (!key) return;

      if (key === 'thickness') {
        currentThickness = 1.5;
        const targetControl = document.getElementById('adv-thickness') as HTMLInputElement | null;
        if (targetControl) targetControl.value = '1.5';
        saveConfig(false);
        syncAllSlidersFromInputs();
        const dict = LOCALES[currentLocale] || LOCALES['zh-TW'];
        showToast(dict.toastFieldReset.replace('{field}', 'thickness') + ' (1.5)');
        return;
      }
      if (key === 'glowRadius') {
        currentGlow = 0;
        const targetControl = document.getElementById('adv-glowRadius') as HTMLInputElement | null;
        if (targetControl) targetControl.value = '0';
        saveConfig(false);
        syncAllSlidersFromInputs();
        const dict = LOCALES[currentLocale] || LOCALES['zh-TW'];
        showToast(dict.toastFieldReset.replace('{field}', 'glowRadius') + ' (0)');
        return;
      }

      const defaultVal = (DEFAULT_ADVANCED_CONFIG as any)[key];
      (currentConfig as any)[key] = defaultVal;

      const targetControl = document.querySelector<HTMLInputElement | HTMLSelectElement>(`[data-key="${key}"]`);
      if (targetControl) {
        if (targetControl instanceof HTMLInputElement && targetControl.type === 'checkbox') {
          targetControl.checked = !!defaultVal;
        } else {
          targetControl.value = String(defaultVal);
        }
      }

      saveConfig(false);
      syncAllSlidersFromInputs();
      const dict = LOCALES[currentLocale] || LOCALES['zh-TW'];
      showToast(dict.toastFieldReset.replace('{field}', key) + ` (${defaultVal})`);
    });
  });

  // 3. 全部回復預設值
  const btnResetAll = document.getElementById('btn-reset-all');
  if (btnResetAll) {
    btnResetAll.addEventListener('click', async () => {
      const dict = LOCALES[currentLocale] || LOCALES['zh-TW'];
      const confirmed = await showCustomConfirm({
        title: dict.modalTitleResetAll,
        message: dict.confirmResetAll,
        confirmText: dict.modalBtnConfirm,
        cancelText: dict.modalBtnCancel,
        type: 'danger'
      });
      if (confirmed) {
        currentConfig = { ...DEFAULT_ADVANCED_CONFIG };
        currentThickness = 1.5;
        currentGlow = 0;
        populateForm(currentConfig);
        saveConfig(false);
        showToast(dict.toastResetAll);
      }
    });
  }

  // 4. 匯出 JSON
  const btnExport = document.getElementById('btn-export-json');
  if (btnExport) {
    btnExport.addEventListener('click', () => {
      const dict = LOCALES[currentLocale] || LOCALES['zh-TW'];
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(currentConfig, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', dataStr);
      downloadAnchor.setAttribute('download', 'muzen-cursor-advanced-settings.json');
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showToast(dict.toastExportSuccess);
    });
  }

  // 5. 匯入 JSON
  const btnImport = document.getElementById('btn-import-json');
  const fileImportInput = document.getElementById('file-import-input') as HTMLInputElement | null;
  if (btnImport && fileImportInput) {
    btnImport.addEventListener('click', () => {
      fileImportInput.click();
    });

    fileImportInput.addEventListener('change', (e) => {
      const dict = LOCALES[currentLocale] || LOCALES['zh-TW'];
      const target = e.target as HTMLInputElement;
      const file = target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const imported = JSON.parse(event.target?.result as string);
          if (imported && typeof imported === 'object') {
            currentConfig = { ...DEFAULT_ADVANCED_CONFIG, ...imported };
            populateForm(currentConfig);
            saveConfig(false);
            showToast(dict.toastImportSuccess);
          }
        } catch (err) {
          showCustomAlert({
            title: dict.modalTitleError,
            message: dict.alertImportError,
            confirmText: dict.modalBtnGotIt,
            type: 'danger'
          });
        }
        target.value = '';
      };
      reader.readAsText(file);
    });
  }

  // 6. 沙盒控制條（主題與形態）
  const themeSel = document.getElementById('sandbox-theme') as HTMLSelectElement | null;
  if (themeSel) {
    themeSel.addEventListener('change', () => {
      if (themeSel.value === 'auto') {
        isAutoTheme = true;
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
          chrome.storage.sync.set({ muzen_auto_theme: true });
        }
      } else {
        isAutoTheme = false;
        sandboxTheme = themeSel.value as CursorTheme;
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
          chrome.storage.sync.set({
            muzen_auto_theme: false,
            muzen_theme: sandboxTheme
          });
        }
      }
      syncCursorStore();
      applyPageTheme();
    });
  }

  const sandboxBgBtn = document.getElementById('sandbox-bg-toggle') as HTMLButtonElement | null;
  const sandboxContainer = document.getElementById('sandbox-article-container');
  if (sandboxBgBtn && sandboxContainer) {
    sandboxBgBtn.addEventListener('click', () => {
      isSandboxLightBg = !isSandboxLightBg;
      const dict = LOCALES[currentLocale] || LOCALES['zh-TW'];
      if (isSandboxLightBg) {
        sandboxContainer.classList.add('sandbox-light-mode');
        sandboxBgBtn.textContent = dict.sandboxBgLight;
      } else {
        sandboxContainer.classList.remove('sandbox-light-mode');
        sandboxBgBtn.textContent = dict.sandboxBgDark;
      }
      syncCursorStore();
      applyPageTheme();
    });
  }

  const shapeSel = document.getElementById('sandbox-shape') as HTMLSelectElement | null;
  if (shapeSel) {
    shapeSel.addEventListener('change', () => {
      sandboxShape = shapeSel.value as CursorShape;
      syncCursorStore();
    });
  }

  const trailStyleSel = document.getElementById('sandbox-trail-style') as HTMLSelectElement | null;
  if (trailStyleSel) {
    trailStyleSel.addEventListener('change', () => {
      const style = trailStyleSel.value as TrailStyle;
      const nextEffects = {
        ...cursorStore.getState().effects,
        trailStyle: style,
        smear: style === 'smear',
        trail: style === 'trail'
      };
      cursorStore.setState({ effects: nextEffects });
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
        chrome.storage.sync.set({ muzen_effects: nextEffects });
      }
      controller?.moveVertical(2);
      setTimeout(() => controller?.moveVertical(-2), 360);
    });
  }

  // 7. 沙盒方向與模式按鈕 (直接呼叫正版 controller)
  document.getElementById('pad-left')?.addEventListener('click', () => controller?.moveHorizontal(-1));
  document.getElementById('pad-right')?.addEventListener('click', () => controller?.moveHorizontal(1));
  document.getElementById('pad-up')?.addEventListener('click', () => controller?.moveVertical(-1));
  document.getElementById('pad-down')?.addEventListener('click', () => controller?.moveVertical(1));
  document.getElementById('pad-word-fwd')?.addEventListener('click', () => controller?.moveWordForward());
  document.getElementById('pad-v')?.addEventListener('click', () => controller?.toggleVisualMode());
  document.getElementById('pad-yank')?.addEventListener('click', () => controller?.yankSelection());
  document.getElementById('pad-esc')?.addEventListener('click', () => controller?.exitVisualMode());

  // 8. 每個選項滑鼠懸浮 (hover) 即時動態效果模擬
  document.querySelectorAll<HTMLElement>('.field-card').forEach((card) => {
    const control = card.querySelector<HTMLInputElement | HTMLSelectElement>('input[data-key], select[data-key]');
    const key = control?.getAttribute('data-key') as keyof AdvancedConfig | null;
    if (!key) return;

    card.addEventListener('mouseenter', () => {
      card.classList.add('is-previewing');
      startPreview(key);
    });

    card.addEventListener('mouseleave', () => {
      card.classList.remove('is-previewing');
      stopPreview();
    });
  });

  // 9. 標籤頁點擊切換
  document.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab') as OptionsTabId;
      if (targetTab) switchTab(targetTab);
    });
  });

  // 11. 完全停用名單儲存 (Blacklist)
  document.getElementById('btn-save-excluded')?.addEventListener('click', () => {
    const input = document.getElementById('excluded-sites-input') as HTMLTextAreaElement | null;
    if (input) {
      const sites = Array.from(new Set(
        input.value
          .split('\n')
          .map((s) => s.trim().toLowerCase())
          .filter((s) => s.length > 0)
      ));
      input.value = sites.join('\n');

      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
        chrome.storage.sync.set({ muzen_excluded_sites: sites }, () => {
          showToast();
        });
      } else {
        localStorage.setItem('muzen_excluded_sites', JSON.stringify(sites));
        showToast();
      }

      // 廣播至所有已開啟分頁
      if (typeof chrome !== 'undefined' && chrome.tabs && chrome.tabs.query) {
        chrome.tabs.query({}, (tabs) => {
          tabs.forEach((tab) => {
            if (tab.id) {
              chrome.tabs.sendMessage(tab.id, {
                type: 'UPDATE_EXCLUDED_SITES',
                excludedSites: sites
              }).catch(() => {});
            }
          });
        });
      }

      const btn = document.getElementById('btn-save-excluded');
      const dict = LOCALES[currentLocale] || LOCALES['zh-TW'];
      if (btn) btn.textContent = dict.blacklistSavedBtn;
      setTimeout(() => {
        if (btn) btn.textContent = dict.blacklistSaveBtn;
      }, 1800);
    }
  });

  // 12. 還原預設按鍵
  document.getElementById('btn-reset-keybindings')?.addEventListener('click', async () => {
    const dict = LOCALES[currentLocale] || LOCALES['zh-TW'];
    const confirmed = await showCustomConfirm({
      title: dict.modalTitleResetKeys,
      message: dict.confirmResetKeysMsg,
      confirmText: dict.modalBtnConfirm,
      cancelText: dict.modalBtnCancel,
      type: 'warning'
    });
    if (!confirmed) return;

    currentKeybindings = {
      ...DEFAULT_KEYBINDINGS,
      bindings: { ...DEFAULT_KEYBINDINGS.bindings }
    };
    saveKeybindings(false);
    renderKeybindingsList();

    const jumpModeSelect = document.getElementById('jump-mode-select') as HTMLSelectElement | null;
    if (jumpModeSelect) {
      jumpModeSelect.value = 'toggle';
    }

    const enableJumpMenuCheckbox = document.getElementById('enable-jump-menu') as HTMLInputElement | null;
    if (enableJumpMenuCheckbox) {
      enableJumpMenuCheckbox.checked = true;
    }

    const horizontalWrapCheckbox = document.getElementById('horizontal-wrap') as HTMLInputElement | null;
    if (horizontalWrapCheckbox) {
      horizontalWrapCheckbox.checked = false;
    }

    showToast(dict.toastKeybindingsReset);
  });

  // 12b. 跳轉模式切換
  document.getElementById('jump-mode-select')?.addEventListener('change', (e) => {
    const sel = e.target as HTMLSelectElement;
    currentKeybindings.jumpMode = (sel.value as JumpMode) || 'toggle';
    saveKeybindings();
  });

  // 12c. 浮動跳轉選單開關切換
  document.getElementById('enable-jump-menu')?.addEventListener('change', (e) => {
    const chk = e.target as HTMLInputElement;
    currentKeybindings.enableJumpMenu = chk.checked;
    saveKeybindings();
  });

  // 12d. 水平移動行邊界自動換行開關切換 (對應 Vim whichwrap)
  document.getElementById('horizontal-wrap')?.addEventListener('change', (e) => {
    const chk = e.target as HTMLInputElement;
    currentKeybindings.horizontalWrap = chk.checked;
    saveKeybindings();
  });

  // 12e. 底部狀態列顯示 / 隱藏與進階資訊切換
  document.getElementById('opt-show-status-bar')?.addEventListener('change', (e) => {
    const show = (e.target as HTMLInputElement).checked;
    const advChk = document.getElementById('opt-show-advanced-status-bar') as HTMLInputElement | null;
    if (advChk) advChk.disabled = !show;
    cursorStore.setState({ showStatusBar: show });
    if (typeof chrome !== 'undefined' && chrome.storage?.sync) {
      chrome.storage.sync.set({ muzen_show_status_bar: show });
    }
    showToast();
  });

  document.getElementById('opt-show-advanced-status-bar')?.addEventListener('change', (e) => {
    const showAdv = (e.target as HTMLInputElement).checked;
    cursorStore.setState({ showAdvancedStatusBar: showAdv });
    if (typeof chrome !== 'undefined' && chrome.storage?.sync) {
      chrome.storage.sync.set({ muzen_show_advanced_status_bar: showAdv });
    }
    showToast();
  });

  // 12f. 捲動回顧（後照鏡）開關切換（共用 effects.rearviewMirror / muzen_effects）
  document.getElementById('opt-rearview-mirror')?.addEventListener('change', (e) => {
    const enabled = (e.target as HTMLInputElement).checked;
    const nextEffects = {
      ...cursorStore.getState().effects,
      rearviewMirror: enabled
    };
    cursorStore.setState({ effects: nextEffects });
    if (typeof chrome !== 'undefined' && chrome.storage?.sync) {
      chrome.storage.sync.set({ muzen_effects: nextEffects });
    } else {
      localStorage.setItem('muzen_effects', JSON.stringify(nextEffects));
    }
    showToast();
  });

  // 13. 自訂 Modal 事件綁定 (取消/確認/背景點擊/快捷鍵)
  const modalBackdrop = document.getElementById('custom-modal-backdrop');
  const modalBtnCancel = document.getElementById('modal-btn-cancel');
  const modalBtnConfirm = document.getElementById('modal-btn-confirm');

  modalBtnCancel?.addEventListener('click', () => hideCustomModal(false));
  modalBtnConfirm?.addEventListener('click', () => hideCustomModal(true));
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      hideCustomModal(false);
    }
  });

  window.addEventListener(
    'keydown',
    (e) => {
      if (!modalBackdrop?.classList.contains('hidden')) {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          hideCustomModal(false);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          e.stopPropagation();
          hideCustomModal(true);
        }
      }
    },
    true
  );

  // 14. 全域按鍵錄製與點擊取消監聽
  window.addEventListener('hashchange', applyHashRoute);
  window.addEventListener('keydown', handleGlobalRecordingKeyDown, true);
  window.addEventListener('click', () => {
    if (recordingActionId) {
      stopRecording();
    }
  });
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  // 1. 掛載正版 Shadow DOM 宿主元件 (VimCursorOverlay + VimStatusBar)
  initCursorHost();

  // 2. 初始化正版 CursorController，限定於沙盒段落內
  const sandboxArticle = document.getElementById('sandbox-article');
  if (sandboxArticle) {
    controller = new CursorController({
      containerRoot: sandboxArticle,
      enableScroll: true
    });
    controller.init();
  }

  loadConfig();
  initEvents();

  aiPanelHandle = initAiAssistantPanel({
    getLocale: () => currentLocale,
    getCurrentSnapshot: getCurrentConfigSnapshot,
    applySnapshot: applyConfigSnapshot,
    showToast,
    confirmAction: (title, message) => showCustomConfirm({ title, message, type: 'warning' })
  });

  setTimeout(() => {
    controller?.findInitialTarget();
  }, 120);
});
