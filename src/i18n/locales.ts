/**
 * Muzen Cursor 多國語言字典 (繁體中文、英文、日文)
 */

export type Locale = 'zh-TW' | 'en' | 'ja';

export interface Translations {
  appName: string;
  appSubtitle: string;
  masterSwitchLabel: string;
  masterSwitchSub: string;
  tabStatusActive: string;
  tabStatusStandby: string;
  tabStatusDeepSleep: string;
  tabStatusDisabled: string;
  tabStatusExcluded: string;
  tabStatusLocal: string;
  noticeDeepSleep: string;
  noticeWakeUp: string;
  noticePageBottom: string;
  noticeWidgetBottom: string;
  noticeFlashNoMatch: string;
  noticeFlashEmpty: string;
  languageLabel: string;
  autoThemeLabel: string;
  autoThemeDesc: string;
  autoThemeActiveColor: string;
  darkThemeLabel: string;
  lightThemeLabel: string;
  detectedDarkLabel: string;
  detectedLightLabel: string;
  themeLabel: string;
  themeGruvboxDark: string;
  themeGruvboxLight: string;
  themeTokyoNight: string;
  themeNord: string;
  themeCatppuccin: string;
  themeEverforest: string;
  themeIntellijDarcula: string;
  themeIntellijLight: string;
  themeDracula: string;
  themeMonokai: string;
  themeOneDark: string;
  themeSolarizedDark: string;
  themeRosePine: string;
  themeCyberpunk: string;
  shapeLabel: string;
  shapeBlock: string;
  shapeHollow: string;
  shapeUnderline: string;
  thicknessLabel: string;
  thicknessPresetThin: string;
  thicknessPresetClassic: string;
  thicknessPresetMedium: string;
  thicknessPresetThick: string;
  glowLabel: string;
  glowOff: string;
  glowOffDetail: string;
  effectsLabel: string;
  motionEffectsLabel: string;
  pulseEffectLabel: string;
  pulseNone: string;
  effectSmooth: string;
  effectBounce: string;
  effectSmoothScroll: string;
  effectBreathe: string;
  effectBlink: string;
  trailStyleLabel: string;
  trailStyleNone: string;
  effectSmear: string;
  effectTrail: string;
  trailStyleLaser: string;
  trailStyleSparkle: string;
  trailStyleRibbon: string;
  hintMotionDefault: string;
  hintEffectSmooth: string;
  hintEffectBounce: string;
  hintEffectSmoothScroll: string;
  hintEffectCharge: string;
  hintEffectRearviewMirror: string;
  hintTrailNone: string;
  hintTrailSmear: string;
  hintTrailTrail: string;
  hintTrailLaser: string;
  hintTrailSparkle: string;
  hintTrailRibbon: string;
  hintPulseNone: string;
  hintPulseBlink: string;
  hintPulseBreathe: string;
  effectCharge: string;
  effectRearviewMirror: string;
  statusBarSectionLabel: string;
  statusBarSectionDesc: string;
  statusBarAdvancedLabel: string;
  blacklistSectionLabel: string;
  blacklistSectionDesc: string;
  blacklistDetecting: string;
  blacklistLocalTab: string;
  blacklistManage: string;
  blacklistPlaceholder: string;
  blacklistSaveBtn: string;
  blacklistSavedBtn: string;
  pdfSectionLabel: string;
  pdfSectionDesc: string;
  pdfConflictHint: string;
  pdfOpenBtn: string;
  shortcutsTitle: string;
  shortcutHjkl: string;
  shortcutHalfPage: string;
  shortcutWbe: string;
  shortcutLineBoundary: string;
  shortcutDocBoundary: string;
  shortcutVisual: string;
  shortcutToggle: string;
  shortcutFlash: string;
  shortcutJumpBack: string;
  shortcutOpenLink: string;
  shortcutEscape: string;
  shortcutEscapeDouble: string;
  footerTip: string;
  statusStartPrompt: string;
  statusCopiedChars: string;
  statusCopiedLines: string;
  statusCharsCount: string;
  statusLinesCount: string;
  statusMinutesLeft: string;
  statusLessMinute: string;
  advancedSettingsBtn: string;
  resetDefaultsBtn: string;
  resetDefaultsConfirm: string;
  resetDefaultsSuccess: string;
  // Options 頁面翻譯
  optionsTitle: string;
  optionsSubtitle: string;
  exportJsonBtn: string;
  importJsonBtn: string;
  resetAllBtn: string;
  groupGeometryTitle: string;
  groupGeometryDesc: string;
  groupPhysicsTitle: string;
  groupPhysicsDesc: string;
  groupTransitionTitle: string;
  groupTransitionDesc: string;
  groupAnimationTitle: string;
  groupAnimationDesc: string;
  groupScrollTitle: string;
  groupScrollDesc: string;
  sandboxTitle: string;
  sandboxDesc: string;
  sandboxPara1: string;
  sandboxPara2: string;
  sandboxPara3: string;
  sandboxPara4: string;
  sandboxPara5: string;
  sandboxPara6: string;
  // Options 欄位標籤與提示
  fieldThickness: string;
  hintThickness: string;
  fieldBorderRadius: string;
  hintBorderRadius: string;
  fieldOutlineOffset: string;
  hintOutlineOffset: string;
  fieldGlowRadius: string;
  hintGlowRadius: string;
  fieldBlockBgOpacity: string;
  hintBlockBgOpacity: string;
  fieldVisualBgOpacity: string;
  hintVisualBgOpacity: string;
  fieldHollowBgOpacity: string;
  hintHollowBgOpacity: string;

  fieldPerspective: string;
  hintPerspective: string;
  fieldTiltAngleX: string;
  hintTiltAngleX: string;
  fieldTiltAngleY: string;
  hintTiltAngleY: string;
  fieldScaleStretchX: string;
  hintScaleStretchX: string;
  fieldScaleSquishY: string;
  hintScaleSquishY: string;
  fieldScaleStretchY: string;
  hintScaleStretchY: string;
  fieldScaleSquishX: string;
  hintScaleSquishX: string;
  fieldDeformSettleMs: string;
  hintDeformSettleMs: string;

  fieldSmoothDurationMs: string;
  hintSmoothDurationMs: string;
  fieldSpringDurationMs: string;
  hintSpringDurationMs: string;
  fieldSpringOvershoot: string;
  hintSpringOvershoot: string;

  fieldBreatheDuration: string;
  hintBreatheDuration: string;
  fieldBreathePeakOpacity: string;
  hintBreathePeakOpacity: string;
  fieldBlinkDuration: string;
  hintBlinkDuration: string;
  fieldMoveSettleDelayMs: string;
  hintMoveSettleDelayMs: string;

  fieldScrollDurationMs: string;
  hintScrollDurationMs: string;
  fieldViewportPaddingTop: string;
  hintViewportPaddingTop: string;
  fieldViewportPaddingBottom: string;
  hintViewportPaddingBottom: string;

  groupSmearTitle: string;
  groupSmearDesc: string;
  fieldSmearStiffness: string;
  hintSmearStiffness: string;
  fieldSmearTrailingStiffness: string;
  hintSmearTrailingStiffness: string;
  fieldSmearTrailingExponent: string;
  hintSmearTrailingExponent: string;
  fieldSmearDamping: string;
  hintSmearDamping: string;
  fieldSmearStopDistance: string;
  hintSmearStopDistance: string;
  fieldSmearMaxLength: string;
  hintSmearMaxLength: string;

  groupTrailTitle: string;
  groupTrailDesc: string;
  fieldTrailMode: string;
  hintTrailMode: string;
  trailModeLine: string;
  trailModeDirect: string;
  fieldTrailCount: string;
  hintTrailCount: string;
  fieldTrailDurationMs: string;
  hintTrailDurationMs: string;
  fieldTrailDecayExponent: string;
  hintTrailDecayExponent: string;
  fieldTrailMaxOpacity: string;
  hintTrailMaxOpacity: string;
  fieldTrailPreserveTrapezoid: string;
  hintTrailPreserveTrapezoid: string;

  groupCanvasTrailTitle: string;
  groupCanvasTrailDesc: string;
  fieldLaserDurationMs: string;
  hintLaserDurationMs: string;
  fieldLaserWidth: string;
  hintLaserWidth: string;
  fieldSparkleDensity: string;
  hintSparkleDensity: string;
  fieldRibbonDurationMs: string;
  hintRibbonDurationMs: string;

  groupChargeTitle: string;
  groupChargeDesc: string;
  fieldChargeStepImpulse: string;
  hintChargeStepImpulse: string;
  fieldChargeThreshold: string;
  hintChargeThreshold: string;
  fieldChargeDecayMs: string;
  hintChargeDecayMs: string;
  fieldChargeMaxGlow: string;
  hintChargeMaxGlow: string;
  fieldChargeTrailBoost: string;
  hintChargeTrailBoost: string;

  sandboxBgLabel: string;
  sandboxBgDark: string;
  sandboxBgLight: string;
  sandboxThemeLabel: string;
  sandboxShapeLabel: string;
  sandboxTrailStyleLabel: string;
  padUpBtn: string;
  padLeftBtn: string;
  padRightBtn: string;
  padDownBtn: string;
  padJumpBtn: string;
  padVisualBtn: string;
  padYankBtn: string;
  padEscBtn: string;
  diagPerspective: string;
  diagTilt: string;
  diagSettleTime: string;

  unitSeconds: string;
  unitTension: string;
  resetFieldTooltip: string;
  toastUpdated: string;
  toastFieldReset: string;
  confirmResetAll: string;
  toastResetAll: string;
  toastExportSuccess: string;
  toastImportSuccess: string;
  alertImportError: string;

  // 自訂對話框 (Custom Modal)
  modalTitleConfirm: string;
  modalTitleResetAll: string;
  modalTitleResetKeys: string;
  modalTitleError: string;
  confirmResetKeysMsg: string;
  modalBtnConfirm: string;
  modalBtnCancel: string;
  modalBtnGotIt: string;

  // 標籤頁與按鍵設定
  popupTabAppearance: string;
  popupTabFeatures: string;
  popupTabShortcuts: string;
  tabAppearanceTitle: string;
  tabPhysicsTitle: string;
  tabEffectsTitle: string;
  tabKeybindingsTitle: string;
  keybindingsSectionTitle: string;
  keybindingsSectionDesc: string;
  jumpModeSectionTitle: string;
  jumpModeSectionDesc: string;
  fieldJumpMode: string;
  hintJumpMode: string;
  jumpModeToggle: string;
  jumpModeHistory: string;
  fieldEnableJumpMenu: string;
  hintEnableJumpMenu: string;
  enableJumpMenuText: string;
  horizontalNavSectionTitle: string;
  horizontalNavSectionDesc: string;
  fieldHorizontalWrap: string;
  hintHorizontalWrap: string;
  horizontalWrapText: string;
  conflictStrategyTitle: string;
  conflictStrategyDesc: string;
  conflictModeActiveOnly: string;
  conflictModeActiveOnlyDesc: string;
  conflictModeAlways: string;
  conflictModeAlwaysDesc: string;
  conflictModeRequireModifier: string;
  conflictModeRequireModifierDesc: string;
  passthroughSitesTitle: string;
  passthroughSitesDesc: string;
  passthroughPlaceholder: string;
  savePassthroughBtn: string;
  passthroughSavedBtn: string;
  siteRulesTitle: string;
  siteRulesDesc: string;

  groupSystemKeysTitle: string;
  groupMoveKeysTitle: string;
  groupWordKeysTitle: string;
  groupPageKeysTitle: string;
  groupVisualKeysTitle: string;
  groupLinkKeysTitle: string;

  actionToggleCursor: string;
  descToggleCursor: string;
  actionEscape: string;
  descEscape: string;
  actionEscapeDouble: string;
  descEscapeDouble: string;
  actionMoveLeft: string;
  descMoveLeft: string;
  actionMoveRight: string;
  descMoveRight: string;
  actionMoveUp: string;
  descMoveUp: string;
  actionMoveDown: string;
  descMoveDown: string;
  actionWordForward: string;
  descWordForward: string;
  actionWordBackward: string;
  descWordBackward: string;
  actionWordEnd: string;
  descWordEnd: string;
  actionLineStart: string;
  descLineStart: string;
  actionLineFirstNonBlank: string;
  descLineFirstNonBlank: string;
  actionLineEnd: string;
  descLineEnd: string;
  actionHalfPageDown: string;
  descHalfPageDown: string;
  actionHalfPageUp: string;
  descHalfPageUp: string;
  actionDocStart: string;
  descDocStart: string;
  actionDocEnd: string;
  descDocEnd: string;
  actionJumpBackLine: string;
  descJumpBackLine: string;
  actionJumpBackExact: string;
  descJumpBackExact: string;
  actionVisualMode: string;
  descVisualMode: string;
  actionVisualLineMode: string;
  descVisualLineMode: string;
  actionYank: string;
  descYank: string;
  actionOpenLink: string;
  descOpenLink: string;
  actionOpenLinkNewTab: string;
  descOpenLinkNewTab: string;
  actionFlashJump: string;
  descFlashJump: string;
  actionFlashSearch: string;
  descFlashSearch: string;
  statusLinkBadge: string;
  statusMenuLightSleep: string;
  statusMenuWakeCursor: string;
  statusMenuDeepSleep: string;
  statusMenuAdvancedBar: string;
  statusMenuHideBar: string;
  statusMenuExcludeSite: string;
  statusMenuRestoreSite: string;
  statusMenuOpenOptions: string;
  noticeLightSleep: string;
  noticeSiteExcluded: string;
  noticeStatusBarHidden: string;

  recordKeyBtn: string;
  recordingKeyPrompt: string;
  clearKeyBtn: string;
  resetKeybindingsBtn: string;
  keyConflictWarning: string;
  keyDisabledText: string;
  toastKeybindingsReset: string;
  openKeybindingsSettingsBtn: string;

  // 版本與更新 (Updater)
  versionLabel: string;
  checkUpdateBtn: string;
  checkingUpdate: string;
  upToDate: string;
  updateAvailable: string;
  downloadUpdateBtn: string;
  reloadExtensionBtn: string;
  updateCheckFailed: string;
  updateTipSideload: string;

  // AI 調參助手與 BYOK (AI Assistant & BYOK)
  tabAiAssistantTitle: string;
  aiByokSectionTitle: string;
  aiByokSectionDesc: string;
  aiPrivacyNotice: string;
  aiProviderLabel: string;
  aiModelLabel: string;
  aiModelPlaceholder: string;
  aiFetchModelsBtn: string;
  aiFetchingModels: string;
  aiModelsLoaded: string;
  aiModelsSelectPlaceholder: string;
  aiModelsEmpty: string;
  aiErrModelMissing: string;
  aiBaseUrlLabel: string;
  aiBaseUrlPlaceholder: string;
  aiApiKeyLabel: string;
  aiApiKeyPlaceholder: string;
  aiApiKeyOptionalPlaceholder: string;
  aiEncryptionModeLabel: string;
  aiEncryptionTransparent: string;
  aiEncryptionPassphrase: string;
  aiPassphraseLabel: string;
  aiPassphrasePlaceholder: string;
  aiUnlockBannerText: string;
  aiUnlockBtn: string;
  aiLockBtn: string;
  aiSaveByokBtn: string;
  aiTestConnBtn: string;
  aiClearKeyBtn: string;
  aiClearKeyConfirmTitle: string;
  aiClearKeyConfirmMsg: string;
  aiStatusNotConfigured: string;
  aiStatusSavedTransparent: string;
  aiStatusSavedPassphraseUnlocked: string;
  aiStatusLocked: string;
  aiStatusOptionalNoKey: string;
  aiMsgByokSaved: string;
  aiMsgTestingConn: string;
  aiMsgConnOk: string;
  aiMsgConnFail: string;
  aiMsgKeyCleared: string;
  aiMsgUnlocked: string;
  aiMsgUnlockFailed: string;
  aiMsgLocked: string;
  aiMsgPassphraseRequired: string;
  aiMsgUnlockBeforeSwitch: string;
  aiChatSectionTitle: string;
  aiChatSectionDesc: string;
  aiChatWelcome: string;
  aiChatInputPlaceholder: string;
  aiSendBtn: string;
  aiCancelBtn: string;
  aiUndoBtn: string;
  aiClearChatBtn: string;
  aiApplyPatchBtn: string;
  aiAppliedPatchBtn: string;
  aiDiffHeader: string;
  aiDiffNoChanges: string;
  aiThinkingText: string;
  aiToastApplied: string;
  aiToastUndone: string;
  aiErrVaultLocked: string;
  aiErrApiKeyMissing: string;
  aiErrRequestFailed: string;
  aiChipSnappy: string;
  aiChipCalm: string;
  aiChipBouncy: string;
  aiChipMinimal: string;

  // 風格檔與自動資料夾備份 (Presets & Folder Backup)
  aiPresetsSectionTitle: string;
  aiPresetsSectionDesc: string;
  aiPresetSavePlaceholder: string;
  aiPresetSaveBtn: string;
  aiPresetEmpty: string;
  aiPresetApplyBtn: string;
  aiPresetDeleteBtn: string;
  aiPresetDeleteConfirmTitle: string;
  aiPresetDeleteConfirmMsg: string;
  aiPresetCountBadge: string;
  aiPresetSavedToast: string;
  aiPresetLoadedToast: string;
  aiPresetDeletedToast: string;
  aiPresetQuotaErr: string;
  aiFolderTitle: string;
  aiFolderHint: string;
  aiFolderStatusUnsupported: string;
  aiFolderStatusUnbound: string;
  aiFolderStatusActive: string;
  aiFolderStatusNeedsAuth: string;
  aiFolderBindBtn: string;
  aiFolderReauthBtn: string;
  aiFolderSyncNowBtn: string;
  aiFolderRestoreBtn: string;
  aiFolderUnbindBtn: string;
  aiFolderRestoreConfirmTitle: string;
  aiFolderRestoreConfirmMsg: string;
  aiFolderMsgSynced: string;
  aiFolderMsgRestored: string;
  aiFolderMsgUnbound: string;
  aiFolderMsgFailed: string;
  aiActionSavePresetBtn: string;
  aiActionApplyAndSavePresetBtn: string;
  aiActionLoadPresetBtn: string;
  aiActionLoadAndTunePresetBtn: string;
  aiActionDeletePresetBtn: string;
  aiActionDoneBtn: string;
  rearviewTitle: string;
  rearviewStatusPinnedResize: string;
  rearviewStatusPinned: string;
  rearviewStatusPaused: string;
  rearviewPinTitle: string;
  rearviewPinBtn: string;
  rearviewUnpinBtn: string;
  rearviewCloseTitle: string;
  rearviewResizeTitle: string;
  rearviewJumpBackTitle: string;
}

export const LOCALES: Record<Locale, Translations> = {
  'zh-TW': {
    appName: 'Muzen Cursor',
    appSubtitle: '霧前禪夢，見字如初',
    masterSwitchLabel: '總電源',
    masterSwitchSub: '控制所有分頁是否啟用',
    tabStatusActive: '當前分頁：正常運作中',
    tabStatusStandby: '當前分頁：淺層待命中 (按 j 喚醒)',
    tabStatusDeepSleep: '當前分頁：單頁休眠中 (按 Esc Esc 喚醒)',
    tabStatusDisabled: '全域總電源已關閉',
    tabStatusExcluded: '當前網域：已列入排除清單',
    tabStatusLocal: '本機分頁：無法注入外掛',
    noticeDeepSleep: '💤 當前分頁已休眠 (連按兩次 Esc 喚醒)',
    noticeWakeUp: '⚡ 已喚醒當前分頁游標',
    noticePageBottom: '已閱卷終 · 抵達底界',
    noticeWidgetBottom: '浮動元件已至邊界',
    noticeFlashNoMatch: '⚡ Flash 無相符目標',
    noticeFlashEmpty: '⚡ 畫面無可跳轉文字',
    languageLabel: '介面語言',
    autoThemeLabel: '智慧感應主題',
    autoThemeDesc: '智慧感應網頁深淺背景，自動演算最佳對比游標色彩',
    autoThemeActiveColor: '已演算最佳色彩',
    darkThemeLabel: '深色網頁主題',
    lightThemeLabel: '淺色網頁主題',
    detectedDarkLabel: '當前網頁：深色模式',
    detectedLightLabel: '當前網頁：淺色模式',
    themeLabel: '色彩主題',
    themeGruvboxDark: 'Gruvbox Dark (經典琥珀)',
    themeGruvboxLight: 'Gruvbox Light (淡雅暖白)',
    themeTokyoNight: 'Tokyo Night (東京暗夜)',
    themeNord: 'Nord (北歐冰原)',
    themeCatppuccin: 'Catppuccin Mocha (典雅摩卡)',
    themeEverforest: 'Everforest (森野之境)',
    themeIntellijDarcula: 'IntelliJ Darcula (極客暗灰)',
    themeIntellijLight: 'IntelliJ Light (皓白純粹)',
    themeDracula: 'Dracula (幽冥吸血鬼)',
    themeMonokai: 'Monokai Pro (經典霓光)',
    themeOneDark: 'One Dark (晨星深藍)',
    themeSolarizedDark: 'Solarized Dark (晴翠深碧)',
    themeRosePine: 'Rosé Pine (復古微醺)',
    themeCyberpunk: 'Cyberpunk (霓虹幻夜)',
    shapeLabel: '游標形態',
    shapeBlock: '實心方塊 (Block)',
    shapeHollow: '空心外框 (Hollow)',
    shapeUnderline: '閱讀底線 (Underline)',
    thicknessLabel: '游標粗細',
    thicknessPresetThin: '1px 極細',
    thicknessPresetClassic: '1.5px 經典',
    thicknessPresetMedium: '2px 標準',
    thicknessPresetThick: '3px 加粗',
    glowLabel: '游標光暈 (0 為無光暈)',
    glowOff: '無',
    glowOffDetail: '0 (無光暈)',
    effectsLabel: '動態特效 (可複選)',
    motionEffectsLabel: '位移特效 (可複選)',
    pulseEffectLabel: '靜態脈動 (單選)',
    pulseNone: '常駐微光',
    effectSmooth: '平滑位移',
    effectBounce: '彈簧效果',
    effectSmoothScroll: '平滑捲動',
    effectBreathe: '禪意呼吸',
    effectBlink: '經典閃爍',
    trailStyleLabel: '殘影模式 (單選)',
    trailStyleNone: '無',
    effectSmear: '液態拖尾',
    effectTrail: '流光殘影',
    trailStyleLaser: '雷射軌跡',
    trailStyleSparkle: '星塵粒子',
    trailStyleRibbon: '速度線',
    hintMotionDefault: '將游標移至選項上即可查看效果說明',
    hintEffectSmooth: '平滑位移：移動游標時套用流暢過渡動畫，避免生硬瞬移',
    hintEffectBounce: '彈簧效果：移動時產生 3D 透視傾斜與微幅彈性回彈',
    hintEffectSmoothScroll: '平滑捲動：跨螢幕或翻頁時採用柔和物理捲動跟隨',
    hintEffectCharge: '動能蓄力：快速連按方向鍵時累積能量，強化光暈與特效強度',
    hintEffectRearviewMirror: '捲動回顧：大距離翻頁時於角落短暫顯示出發位置後照鏡',
    hintTrailNone: '關閉所有殘影與拖尾特效，維持最純淨的專注閱讀畫面',
    hintTrailSmear: '液態拖尾：四角彈簧連續形變拉扯，帶來滑順流暢的液態延伸感',
    hintTrailTrail: '流光殘影：移動後於後方留下多片漸淡的 3D 梯形殘影分身',
    hintTrailLaser: '雷射軌跡：游標瞬間到位，起終點之間射出一道發光能量光束',
    hintTrailSparkle: '星塵粒子：移動路徑沿途灑落帶微幅漂浮的發光像素粒子',
    hintTrailRibbon: '速度線：追蹤游標上下緣近期軌跡，畫出極簡俐落的雙線條',
    hintPulseNone: '常駐微光：游標靜止時保持穩定常亮不閃爍',
    hintPulseBlink: '經典閃爍：游標靜止時以終端機節奏閃爍提示當前位置',
    hintPulseBreathe: '禪意呼吸：游標靜止時以柔和緩慢的呼吸光暈律動',
    effectCharge: '動能蓄力',
    effectRearviewMirror: '捲動回顧',
    statusBarSectionLabel: '顯示底部狀態列',
    statusBarSectionDesc: '畫面右下角呈現目前 Vim 模式與文章進度',
    statusBarAdvancedLabel: '進階長文閱讀輔助 (章節標題與預估時間)',
    blacklistSectionLabel: '在此網站停用',
    blacklistSectionDesc: '排除之網域將自動凍結游標，避免干擾編輯器或專用快捷鍵',
    blacklistManage: '⚙️ 管理排除名單',
    blacklistPlaceholder: '每行輸入一個網域，例如：\ndocs.google.com\nmail.google.com\nnotion.so',
    blacklistSaveBtn: '儲存排除名單',
    blacklistSavedBtn: '✓ 已儲存',
    blacklistDetecting: '偵測中...',
    blacklistLocalTab: '本機分頁',
    pdfSectionLabel: 'PDF 閱讀接管 (PDF.js)',
    pdfSectionDesc: '開啟後，點擊 .pdf 網址將自動進入禪意閱讀器',
    pdfConflictHint: '提示：若安裝了 Adobe Acrobat 等 PDF 擴充功能，可能會發生接管衝突，建議停用衝突擴充功能以獲得最佳體驗。',
    pdfOpenBtn: '📄 開啟 PDF 閱讀器',
    shortcutsTitle: '快捷鍵指引',
    shortcutHjkl: '字元 / 行 移動',
    shortcutHalfPage: '向下 / 向上半頁跳轉',
    shortcutWbe: '中英文智慧跳詞 / 詞尾',
    shortcutLineBoundary: '跳至行首 / 首個字元 / 行尾',
    shortcutDocBoundary: '全文開頭 / 結尾',
    shortcutVisual: '字元 / 行選取 / 複製',
    shortcutEscape: '淺層待命 / 退出選取',
    shortcutEscapeDouble: '單頁休眠 / 喚醒 (雙向)',
    shortcutToggle: '單頁休眠 / 喚醒 (備用)',
    shortcutFlash: '全域視覺跳轉 / Flash 搜尋',
    shortcutJumpBack: '跳回前次位置 (行首 / 精確)',
    shortcutOpenLink: '開啟超連結 / 新分頁開啟',
    footerTip: '點擊網頁文字即可立即錨定閱讀焦點',
    statusStartPrompt: '點擊文字或按 j 開始',
    statusCopiedChars: '✓ 已複製 {count} 個字元',
    statusCopiedLines: '✓ 已複製 {count} 行',
    statusCharsCount: '{count} 字',
    statusLinesCount: '{count} 行',
    statusMinutesLeft: '剩 ~{min} 分鐘',
    statusLessMinute: '< 1 分鐘',
    advancedSettingsBtn: '進階數值調校',
    resetDefaultsBtn: '回復預設值',
    resetDefaultsConfirm: '確定回復預設值？',
    resetDefaultsSuccess: '已回復預設值',
    optionsTitle: 'Muzen Cursor 進階數值調校',
    optionsSubtitle: '自由輸入精確數值，客製化物理阻尼、梯形形變與視覺筆觸',
    exportJsonBtn: '📤 匯出 JSON',
    importJsonBtn: '📥 匯入 JSON',
    resetAllBtn: '↺ 全部回復預設值',
    groupGeometryTitle: '幾何外觀與筆觸 (Geometry & Appearance)',
    groupGeometryDesc: '控制游標輪廓線條、圓角弧度與色彩半透明度',
    groupPhysicsTitle: '梯形彈跳與 3D 透視物理 (Trapezoid & 3D Deformation)',
    groupPhysicsDesc: '招牌梯形回彈與立體果凍形變數值',
    groupTransitionTitle: '平滑過渡與阻尼時間 (Transition & Spring Physics)',
    groupTransitionDesc: '位移過渡曲線與超調回彈彈力',
    groupAnimationTitle: '動態節奏與避震計時器 (Animation & Rhythm)',
    groupAnimationDesc: '控制呼吸燈律動、閃爍循環與移動停止後的避震恢復',
    groupScrollTitle: '平滑捲動與黃金視野 (Scrolling & Viewport)',
    groupScrollDesc: 'Ease-Out Cubic 視窗阻尼捲動與黃金閱讀邊界',
    sandboxTitle: '即時物理互動沙盒',
    sandboxDesc: '輸入左側任意數值即可即時反映。支援鍵盤 h / j / k / l 或點擊下方按鈕進行測試：',
    sandboxPara1: '霧前禪夢，見字如初。當字元在深沉的黑色底蘊中漸次浮現，梯形物理的彈性回彈賦予每一個跳躍溫潤的生命力。',
    sandboxPara2: '在喧囂繁複的網路時代，回歸純粹的 Vim 鍵位導航，以最少的手部位移沉浸於文字之美。輕觸 h、j、k、l 感受極致絲滑的阻尼。',
    sandboxPara3: '每一道微光呼吸皆在靜默中守候，於移動瞬間常駐光明，於佇足之時安詳吐納。自由調配專屬數值，找回屬於您的閱讀專注力。',
    sandboxPara4: '黃金視野邊距隨時守候，當游標向下接近底緣或向上逼近頂端，Ease-Out Cubic 物理平滑推動視窗，令目光恆常平靜安歇。',
    sandboxPara5: '輕按 v 鍵進入 Visual 選取模式，字句反白隨心所欲；按 y 複製智慧存檔，Esc 還原沉浸節奏，行雲流水不著痕跡。',
    sandboxPara6: '長文深處，一念清寂。上下翻飛間，阻尼與彈力在此交會，讓每一次指尖的輕敲，皆成為閱讀旅途中的極致享受。',
    fieldThickness: '游標粗細/線寬 (Thickness)',
    hintThickness: '外框線寬或底線高度',
    fieldBorderRadius: '圓角半徑 (Border Radius)',
    hintBorderRadius: '方塊與外框角落平滑度',
    fieldOutlineOffset: '外框外擴偏移 (Outline Offset)',
    hintOutlineOffset: '實心方塊輪廓向外或向內偏移',
    fieldGlowRadius: '光暈擴散半徑 (Glow Radius)',
    hintGlowRadius: '周邊陰影發光半徑 (0 為關閉)',
    fieldBlockBgOpacity: 'NORMAL 方塊背景透明度',
    hintBlockBgOpacity: '實心方塊底色填充不透明度 (0 ~ 1)',
    fieldVisualBgOpacity: 'VISUAL 選取背景透明度',
    hintVisualBgOpacity: '選取反白高亮不透明度 (0 ~ 1)',
    fieldHollowBgOpacity: '空心內部底色透明度',
    hintHollowBgOpacity: '空心外框形態內部淡彩 (0 ~ 1)',
    fieldPerspective: '3D 透視景深 (Perspective)',
    hintPerspective: '3D 視角距離，數值愈小立體傾角愈強烈',
    fieldTiltAngleX: '水平跳字傾斜角 (Tilt Angle X)',
    hintTiltAngleX: '左右移動 (h/l/w/b) rotateY 旋轉角度',
    fieldTiltAngleY: '垂直跳行傾斜角 (Tilt Angle Y)',
    hintTiltAngleY: '上下換行 (j/k) rotateX 旋轉角度',
    fieldScaleStretchX: '橫向衝刺伸展倍率 (Stretch X)',
    hintScaleStretchX: '左右跳字瞬間水平方向拉伸比例',
    fieldScaleSquishY: '橫向抗積擠壓比例 (Squish Y)',
    hintScaleSquishY: '左右跳字瞬間垂直方向擠壓比例',
    fieldScaleStretchY: '垂直換行伸展倍率 (Stretch Y)',
    hintScaleStretchY: '上下跳行瞬間垂直方向拉長比例',
    fieldScaleSquishX: '垂直換行擠壓比例 (Squish X)',
    hintScaleSquishX: '上下跳行瞬間水平方向微縮比例',
    fieldDeformSettleMs: '形變回彈復原時間 (Settle Time)',
    hintDeformSettleMs: '梯形瞬間恢復為常規矩形的延遲時長',
    fieldSmoothDurationMs: '純平滑位移時長 (Smooth Duration)',
    hintSmoothDurationMs: '未開啟彈簧回彈時之基礎平滑位移耗時',
    fieldSpringDurationMs: '彈簧回彈過渡時長 (Spring Duration)',
    hintSpringDurationMs: '開啟彈跳時之衝刺與回彈動畫時長',
    fieldSpringOvershoot: '彈簧超調張力係數 (Overshoot)',
    hintSpringOvershoot: 'Cubic-bezier(0.34, X, 0.64, 1) 彈力超調值',
    fieldBreatheDuration: '呼吸燈完整週期 (Breathe Duration)',
    hintBreatheDuration: '吸氣至頂峰再呼氣之完整循環時長',
    fieldBreathePeakOpacity: '呼吸燈頂峰不透明度 (Peak Opacity)',
    hintBreathePeakOpacity: '吸氣至最亮頂峰時的不透明度 (0 ~ 1)',
    fieldBlinkDuration: '經典閃爍循環週期 (Blink Duration)',
    hintBlinkDuration: '終端機閃爍完整亮滅週期時長',
    fieldMoveSettleDelayMs: '移動避震恢復延遲 (Move Settle Delay)',
    hintMoveSettleDelayMs: '停止打字移動後，恢復閃爍/呼吸之延遲',
    fieldScrollDurationMs: '視窗平滑捲動時長 (Scroll Duration)',
    hintScrollDurationMs: 'Ease-Out Cubic 物理平滑捲動之總耗時',
    fieldViewportPaddingTop: '視窗頂部安全邊距 (Padding Top)',
    hintViewportPaddingTop: '游標向上接近頂部多少像素時自動推動頁面',
    fieldViewportPaddingBottom: '視窗底部安全邊距 (Padding Bottom)',
    hintViewportPaddingBottom: '游標向下接近底部多少像素時自動推動頁面',
    groupSmearTitle: '液態拖尾物理引擎 (Liquid Smear)',
    groupSmearDesc: '四角獨立彈簧阻尼物理，移動時產生連續滑順的液態形變拉扯與漸層收尾',
    fieldSmearStiffness: '前導角剛性 (Leading Stiffness)',
    hintSmearStiffness: '朝向移動方向的前導頂點彈簧剛性，越高越迅速抵達目標 (0.1 - 1.0)',
    fieldSmearTrailingStiffness: '拖尾角剛性 (Trailing Stiffness)',
    hintSmearTrailingStiffness: '背對移動方向的拖尾頂點剛性，越低拖尾拉扯越長 (0.05 - 1.0)',
    fieldSmearTrailingExponent: '角度衰減指數 (Trailing Exponent)',
    hintSmearTrailingExponent: '控制對角線移動時側邊角的剛性過渡曲率，越高尖尾越銳利 (1.0 - 5.0)',
    fieldSmearDamping: '物理阻尼係數 (Damping)',
    hintSmearDamping: '控制收尾減速與微幅過衝感，越低越有彈性回彈 (0.1 - 0.99)',
    fieldSmearStopDistance: '收斂停止閾值 (Stop Distance)',
    hintSmearStopDistance: '四角距離目標小於此像素值時停止物理運算並歸位 (px)',
    fieldSmearMaxLength: '最大拖尾長度限制 (Max Length)',
    hintSmearMaxLength: '限制長距離跳轉時的最大拉伸長度；設為 0 表示不限制 (px)',

    groupTrailTitle: '流光殘影與動態拖尾 (Motion Trail & Afterimage)',
    groupTrailDesc: '移動時留下由濃漸淡、且保持 3D 透視梯形角度的水墨流光拖尾',
    fieldTrailMode: '殘影軌跡模式 (Trail Mode)',
    hintTrailMode: '選擇換行時殘影貼著每一行穿梭流動，或兩點起終點直線躍遷',
    trailModeLine: '逐行流光 (貼著每一行流動)',
    trailModeDirect: '兩點躍遷 (起終點直線過渡)',
    fieldTrailCount: '殘影階數/數量 (Trail Count)',
    hintTrailCount: '拖尾產生的分身殘影階數 (2 ~ 8 階)',
    fieldTrailDurationMs: '殘影消散時長 (Trail Duration)',
    hintTrailDurationMs: '殘影從顯現至平滑消散的毫秒數 (ms)',
    fieldTrailDecayExponent: '距離衰減曲率 (Decay Exponent)',
    hintTrailDecayExponent: '數值越大，離游標越遠的殘影越快變淡',
    fieldTrailMaxOpacity: '近端殘影不透明度 (Peak Opacity)',
    hintTrailMaxOpacity: '最靠近主游標的殘影起始明亮程度 (0.1 ~ 1.0)',
    fieldTrailPreserveTrapezoid: '保持梯形透視 (Preserve Trapezoid)',
    hintTrailPreserveTrapezoid: '殘影淡出全程鎖定 3D 透視梯形形變角度',
    groupCanvasTrailTitle: '雷射 / 星塵 / 速度線微調 (Canvas Effects)',
    groupCanvasTrailDesc: '調整雷射軌跡、星塵粒子與速度線三種 Canvas 殘影模式的持續時間與強度',
    fieldLaserDurationMs: '雷射持續時長 (Laser Duration)',
    hintLaserDurationMs: '雷射光束從發射到完全淡出的毫秒數 (ms)',
    fieldLaserWidth: '雷射光束寬度 (Laser Width)',
    hintLaserWidth: '雷射光束核心的基礎線條粗細 (px)',
    fieldSparkleDensity: '星塵粒子密度 (Sparkle Density)',
    hintSparkleDensity: '移動時噴灑的星塵粒子數量倍率 (0.3 - 2.5)',
    fieldRibbonDurationMs: '速度線殘留時長 (Ribbon Duration)',
    hintRibbonDurationMs: '速度線上下緣雙軌跡的保留時間 (ms)',

    groupChargeTitle: '動能蓄力與過載超頻 (Kinetic Charge & Overdrive)',
    groupChargeDesc: '高速連續按鍵或長按時積蓄動能，升溫提升光澤與殘影，放開時平滑阻尼散熱',
    fieldChargeStepImpulse: '充能速率/單步衝量 (Step Impulse)',
    hintChargeStepImpulse: '每次有效按鍵注入的動能增量 (0.005 ~ 0.200，預設 0.035 延緩十倍)',
    fieldChargeThreshold: '白熱超載門檻 (Overdrive Threshold)',
    hintChargeThreshold: '開始泛起熾白電光核心的蓄力比例 (0.30 ~ 0.95，預設 0.70 延後變白)',
    fieldChargeDecayMs: '散熱冷卻時長 (Cooldown Decay)',
    hintChargeDecayMs: '放開按鍵後從過載降溫平滑恢復常態的毫秒數 (ms，預設 800)',
    fieldChargeMaxGlow: '超載光暈峰值 (Overdrive Glow)',
    hintChargeMaxGlow: '滿蓄力時向外噴發之電光光暈最大擴散半徑 (px，預設 14)',
    fieldChargeTrailBoost: '滿蓄力殘影增量 (Trail Boost)',
    hintChargeTrailBoost: '高速滿蓄力超載時額外激發的流光殘影階數 (預設 +3 階)',
    sandboxBgLabel: '網頁底色：',
    sandboxBgDark: '🌙 模擬深色',
    sandboxBgLight: '☀️ 模擬淺色',
    sandboxThemeLabel: '色彩主題：',
    sandboxShapeLabel: '游標形態：',
    sandboxTrailStyleLabel: '殘影模式：',
    padUpBtn: '↑ k (上行)',
    padLeftBtn: '← h (左字)',
    padRightBtn: 'l (右字) →',
    padDownBtn: '↓ j (下行)',
    padJumpBtn: 'w (跳詞)',
    padVisualBtn: 'v (選取)',
    padYankBtn: 'y (複製)',
    padEscBtn: 'Esc (取消)',
    diagPerspective: '透視景深:',
    diagTilt: '傾斜角度:',
    diagSettleTime: '回彈時間:',
    unitSeconds: '秒 (s)',
    unitTension: '張力',
    resetFieldTooltip: '還原預設值',
    toastUpdated: '✓ 數值已更新並同步至全部分頁',
    toastFieldReset: '已將「{field}」還原為預設值',
    confirmResetAll: '確定要將所有進階數值回復為官方預設值嗎？',
    toastResetAll: '✓ 所有進階數值已回復為預設值',
    toastExportSuccess: '✓ 已匯出設定檔 (JSON)',
    toastImportSuccess: '✓ 成功匯入外部進階設定',
    alertImportError: '匯入失敗：JSON 格式無效',

    modalTitleConfirm: '確認操作',
    modalTitleResetAll: '回復所有預設值',
    modalTitleResetKeys: '還原預設按鍵',
    modalTitleError: '錯誤提示',
    confirmResetKeysMsg: '確定要將所有自訂快捷鍵還原為初始設定嗎？現有的按鍵配置將被覆蓋。',
    modalBtnConfirm: '確定還原',
    modalBtnCancel: '取消',
    modalBtnGotIt: '我知道了',

    popupTabAppearance: '🎨 外觀動態',
    popupTabFeatures: '🛠️ 閱讀功能',
    popupTabShortcuts: '⌨️ 快捷支援',
    tabAppearanceTitle: '🎨 外觀與筆觸',
    tabPhysicsTitle: '⚡ 物理與動態',
    tabEffectsTitle: '☄️ 殘影與動能',
    tabKeybindingsTitle: '⌨️ 按鍵與網站管理',
    keybindingsSectionTitle: '快捷鍵設定與防衝突機制',
    keybindingsSectionDesc: '自訂所有 Vim 導航按鍵，並靈活應對 YouTube、GitHub、Gmail 等網頁專屬快捷鍵',
    jumpModeSectionTitle: '跳轉與回溯模式 (Jump Mode)',
    jumpModeSectionDesc: "設定連按 '' 或 `` 鍵時的跳轉行為",
    fieldJumpMode: '回跳行為 (Back Navigation)',
    hintJumpMode: '選擇雙點來回對照或依序回溯歷史堆疊',
    jumpModeToggle: '雙點來回切換 (Vim 經典 Toggle - 推薦)',
    jumpModeHistory: '歷史堆疊依序回溯 (Stack 歷史導航)',
    fieldEnableJumpMenu: 'Neovim 浮動跳轉選單 (Floating Jump Menu)',
    hintEnableJumpMenu: "單按 ' 或 ` 鍵稍候即彈出最近跳轉歷史，按下數字鍵 1-9 即可精確飛躍",
    enableJumpMenuText: '啟用浮動選單 HUD',
    horizontalNavSectionTitle: '水平導航與行邊界 (Horizontal Navigation)',
    horizontalNavSectionDesc: '控制 h / l 左右移動抵達視覺行首尾時的邊界行為 (對應 Vim whichwrap)',
    fieldHorizontalWrap: '行邊界自動換行 (Line Wrap / whichwrap)',
    hintHorizontalWrap: '關閉時貼近正統 Vim 預設，h / l 抵達行首或行尾即停住不跨行；開啟後可自動跨入上一行或下一行',
    horizontalWrapText: '允許 h / l 在行首與行尾自動換行',
    conflictStrategyTitle: '網頁快捷鍵衝突防護策略',
    conflictStrategyDesc: '當瀏覽本身已有內建快捷鍵的網頁時，選擇 Muzen Cursor 的接管方式',
    conflictModeActiveOnly: '僅游標喚醒時接管 (推薦)',
    conflictModeActiveOnlyDesc: '平常放行單鍵給 YouTube、Gmail；按下切換鍵 (alt + v) 或點擊文字喚醒游標後才接管，按 Esc 隱藏後立即歸還網頁。',
    conflictModeAlways: '隨時接管模式 (經典 Vim)',
    conflictModeAlwaysDesc: '隨時響應單鍵快捷鍵（可能與 YouTube、Gmail 原生按鍵重疊）。',
    conflictModeRequireModifier: '修飾鍵模式 (alt 組合鍵)',
    conflictModeRequireModifierDesc: '所有導航鍵強制搭配 alt 修飾鍵 (例如 alt + j/k)，100% 杜絕與任何網頁單鍵衝突。',
    passthroughSitesTitle: '快捷鍵直通網站清單 (Passthrough Sites)',
    passthroughSitesDesc: '在此清單內的網域中，自動避讓網頁原生快捷鍵，平時不誤彈出；按 alt + v 可隨時喚醒接管',
    passthroughPlaceholder: '每行一個網域，例如：\ngithub.com\nyoutube.com\nmail.google.com\nnotion.so',
    savePassthroughBtn: '儲存直通清單',
    passthroughSavedBtn: '✓ 直通名單已儲存',
    siteRulesTitle: '網站規則與相容性管理',
    siteRulesDesc: '分區管理「快捷鍵直通名單」與「完全停用名單」，徹底杜絕衝突與混淆',

    groupSystemKeysTitle: '系統與喚醒控制',
    groupMoveKeysTitle: '游標字元與跳行移動',
    groupWordKeysTitle: '智慧跳詞與行邊界',
    groupPageKeysTitle: '翻頁與全文躍遷',
    groupVisualKeysTitle: 'Visual 選取與文字複製',
    groupLinkKeysTitle: '超連結跳轉與瀏覽 (Links)',

    actionEscape: '淺層休眠 / 退出選取',
    descEscape: '退出 Visual 選取回到普通模式，或隱藏游標進入淺層休眠 (保留狀態列，隨時按 j 喚醒)',
    actionEscapeDouble: '深層休眠雙向開關',
    descEscapeDouble: '開啟時深層休眠並隱藏狀態列；休眠時重新喚醒接管',
    actionToggleCursor: '備用深層休眠開關',
    descToggleCursor: '強制切換深層休眠或喚醒接管 (全域備用)',
    actionMoveLeft: '向左移動 (Move Left)',
    descMoveLeft: '游標向左移動一個字元',
    actionMoveRight: '向右移動 (Move Right)',
    descMoveRight: '游標向右移動一個字元',
    actionMoveUp: '向上移動 (Move Up)',
    descMoveUp: '游標向上跳動一行',
    actionMoveDown: '向下移動 (Move Down)',
    descMoveDown: '游標向下跳動一行',
    actionWordForward: '向前跳詞 (Word Forward)',
    descWordForward: '智慧跳至下一個詞彙開頭',
    actionWordBackward: '向後退詞 (Word Backward)',
    descWordBackward: '智慧退回上一個詞彙開頭',
    actionWordEnd: '跳至詞尾 (Word End)',
    descWordEnd: '跳至當前或下一個詞彙結尾',
    actionLineStart: '跳至行首 (Line Start)',
    descLineStart: '瞬移至當前視覺行最前端',
    actionLineFirstNonBlank: '跳至行首非空白字元 (First Non-Blank)',
    descLineFirstNonBlank: '跳過縮排空白，停在當前視覺行第一個非空白字元',
    actionLineEnd: '跳至行尾 (Line End)',
    descLineEnd: '瞬移至當前視覺行最末端',
    actionHalfPageDown: '向下半頁 (Half-page Down)',
    descHalfPageDown: '視窗與游標向下推進半頁視野',
    actionHalfPageUp: '向上半頁 (Half-page Up)',
    descHalfPageUp: '視窗與游標向上回推半頁視野',
    actionDocStart: '跳至全文開頭 (Doc Start)',
    descDocStart: '連按兩次 g 跳回全文最頂部',
    actionDocEnd: '跳至全文結尾 (Doc End)',
    descDocEnd: '直接躍遷至文章最底部結尾',
    actionJumpBackLine: "跳回前次行首 (Jump Line: '')",
    descJumpBackLine: "連按兩次 ' 跳回前一跳轉點所在行行首，再按一次可切換",
    actionJumpBackExact: '跳回前次精確字元 (Jump Exact: ``)',
    descJumpBackExact: '連按兩次 ` 跳回前一跳轉點的精確游標字元，再按一次可切換',
    actionVisualMode: 'Visual 選取模式',
    descVisualMode: '進入文字高亮反白選取狀態',
    actionVisualLineMode: 'Visual Line 整行選取模式',
    descVisualLineMode: '整行選取文字並觸發流光展開動效',
    actionYank: '複製選取文字 (Yank)',
    descYank: '將 Visual 選取字句複製至剪貼簿',
    actionOpenLink: '開啟超連結 (Open Link)',
    descOpenLink: '當游標停在超連結文字上時開啟該連結',
    actionOpenLinkNewTab: '新分頁開啟超連結 (Open in New Tab)',
    descOpenLinkNewTab: '當游標停在超連結文字上時於背景新分頁開啟該連結',
    actionFlashJump: '全域標籤直達 (Hint Mode)',
    descFlashJump: '顯示視口內所有段落與浮動視窗的跳轉標籤，按標籤跨區直達（按 / 切換搜尋）',
    actionFlashSearch: 'Flash 搜尋跳轉 (flash.nvim)',
    descFlashSearch: '輸入關鍵字即時過濾畫面所有文字並自動分配無衝突跳轉標籤',
    statusLinkBadge: '連結',
    statusMenuLightSleep: '淺層休眠',
    statusMenuWakeCursor: '喚醒游標',
    statusMenuDeepSleep: '深層休眠',
    statusMenuAdvancedBar: '進階狀態列',
    statusMenuHideBar: '隱藏狀態列',
    statusMenuExcludeSite: '停用此網站',
    statusMenuRestoreSite: '恢復此網站',
    statusMenuOpenOptions: '開啟完整設定頁',
    noticeLightSleep: '💤 已進入淺層休眠 (按 j 喚醒)',
    noticeSiteExcluded: '🚫 已將此網站加入排除名單',
    noticeStatusBarHidden: '🙈 狀態列已隱藏（可於擴充功能選單或設定頁開啟）',

    recordKeyBtn: '點擊錄製',
    recordingKeyPrompt: '請按下按鍵組合...',
    clearKeyBtn: '停用',
    resetKeybindingsBtn: '↺ 還原預設按鍵',
    keyConflictWarning: '此按鍵已被其他動作使用！',
    keyDisabledText: '已停用',
    toastKeybindingsReset: '✓ 按鍵設定已還原為官方預設值',
    openKeybindingsSettingsBtn: '自訂按鍵與防衝突設定',

    // 版本與更新 (Updater)
    versionLabel: '版本',
    checkUpdateBtn: '檢查更新',
    checkingUpdate: '正在檢查...',
    upToDate: '已是最新版本',
    updateAvailable: '發現新版本',
    downloadUpdateBtn: '⬇️ 一鍵下載最新版',
    reloadExtensionBtn: '🔄 重新載入套件',
    updateCheckFailed: '無法取得更新資訊',
    updateTipSideload: '下載解壓縮覆蓋原資料夾後，點擊「重新載入套件」即可立即生效。',

    // AI 調參助手與 BYOK (AI Assistant & BYOK)
    tabAiAssistantTitle: '✨ AI 調參助手',
    aiByokSectionTitle: 'BYOK 連線與金鑰保險箱',
    aiByokSectionDesc: '使用您自己的 API Key，以口語對話調整進階物理與視覺參數',
    aiPrivacyNotice: 'API Key 僅加密儲存於本機瀏覽器，絕不同步至雲端，亦不會包含於匯出的 JSON 設定檔中。',
    aiProviderLabel: 'AI 服務商 (Provider)',
    aiModelLabel: '模型名稱 (Model)',
    aiModelPlaceholder: '請先輸入 API Key 讀取模型，或手動輸入模型 ID',
    aiFetchModelsBtn: '🔄 讀取模型',
    aiFetchingModels: '正在讀取可用模型清單...',
    aiModelsLoaded: '✓ 已讀取 {count} 個可用模型，請選擇欲使用的模型',
    aiModelsSelectPlaceholder: '— 請從已讀取的 {count} 個模型中選擇 —',
    aiModelsEmpty: '此端點未回傳任何可用模型，請手動輸入模型 ID',
    aiErrModelMissing: '尚未選擇或輸入模型名稱，請先讀取並選擇模型。',
    aiBaseUrlLabel: '自訂 Base URL',
    aiBaseUrlPlaceholder: '例如 http://localhost:11434/v1',
    aiApiKeyLabel: 'API Key（留空則維持已存金鑰）',
    aiApiKeyPlaceholder: '輸入新的 API Key 以儲存或覆寫',
    aiApiKeyOptionalPlaceholder: '選填（Ollama 等本機服務可留空）',
    aiEncryptionModeLabel: '本機金鑰加密模式',
    aiEncryptionTransparent: '本機透明加密（免每次輸入密碼）',
    aiEncryptionPassphrase: '主密碼加密（重開瀏覽器需解鎖）',
    aiPassphraseLabel: '主密碼 (Passphrase)',
    aiPassphrasePlaceholder: '設定或輸入主密碼',
    aiUnlockBannerText: '金鑰保險箱已鎖定，請輸入主密碼以解鎖使用 AI 對話：',
    aiUnlockBtn: '🔓 解鎖',
    aiLockBtn: '🔒 鎖定',
    aiSaveByokBtn: '💾 儲存設定與金鑰',
    aiTestConnBtn: '⚡ 測試連線',
    aiClearKeyBtn: '🗑️ 清除金鑰',
    aiClearKeyConfirmTitle: '清除已儲存的金鑰',
    aiClearKeyConfirmMsg: '確定要移除目前服務商在本機加密儲存的 API Key 嗎？',
    aiStatusNotConfigured: '尚未設定金鑰',
    aiStatusSavedTransparent: '已本機透明加密',
    aiStatusSavedPassphraseUnlocked: '主密碼已解鎖',
    aiStatusLocked: '保險箱已鎖定',
    aiStatusOptionalNoKey: '免金鑰（可選填）',
    aiMsgByokSaved: '✓ 已儲存連線設定與加密金鑰',
    aiMsgTestingConn: '正在測試連線...',
    aiMsgConnOk: '✓ 連線成功！模型回應正常',
    aiMsgConnFail: '✗ 連線失敗：',
    aiMsgKeyCleared: '✓ 已清除該服務商的本機金鑰',
    aiMsgUnlocked: '✓ 金鑰保險箱已解鎖',
    aiMsgUnlockFailed: '✗ 主密碼錯誤，無法解鎖',
    aiMsgLocked: '🔒 已鎖定金鑰保險箱',
    aiMsgPassphraseRequired: '請輸入主密碼以啟用主密碼加密模式',
    aiMsgUnlockBeforeSwitch: '請先解鎖保險箱，再切換回本機透明加密模式',
    aiChatSectionTitle: '口語化 AI 調參對話',
    aiChatSectionDesc: '用自然語言描述您想要的游標手感、殘影風格或閱讀氛圍，AI 會產出可預覽套用的參數變更',
    aiChatWelcome: '你好！請用口語告訴我你想要的游標手感（例如「想要更 Q 彈果凍感」、「滑動更俐落低延遲」或「把殘影改得低調一點」），我會幫你調整細節並讓你預覽套用。',
    aiChatInputPlaceholder: '輸入想要的游標手感或微調需求（Enter 送出，Shift+Enter 換行）...',
    aiSendBtn: '送出',
    aiCancelBtn: '停止',
    aiUndoBtn: '↩ 復原上一版',
    aiClearChatBtn: '清除對話',
    aiApplyPatchBtn: '套用變更',
    aiAppliedPatchBtn: '✓ 已套用',
    aiDiffHeader: '建議調整的參數',
    aiDiffNoChanges: '目前設定已符合需求，無須變更數值。',
    aiThinkingText: 'AI 正在推算物理與視覺參數...',
    aiToastApplied: '✓ 已套用 AI 建議參數並同步至沙盒',
    aiToastUndone: '↩ 已復原至上一個設定快照',
    aiErrVaultLocked: '金鑰保險箱目前已鎖定，請先於上方輸入主密碼解鎖。',
    aiErrApiKeyMissing: '尚未設定此服務商的 API Key，請先於上方填寫並儲存。',
    aiErrRequestFailed: '請求失敗：',
    aiChipSnappy: '幫我調成俐落跟手、低延遲的手感',
    aiChipCalm: '調成柔和護眼、帶點禪意呼吸燈的閱讀感',
    aiChipBouncy: '讓游標更有 Q 彈果凍感，拖尾滑順但不要太長',
    aiChipMinimal: '關閉多餘殘影與蓄力過載，保持極簡專注',

    // 風格檔與自動資料夾備份 (Presets & Folder Backup)
    aiPresetsSectionTitle: '風格檔與自動資料夾備份',
    aiPresetsSectionDesc: '以差異壓縮同步至 Chrome 雲端，並可綁定本機或雲端硬碟同步資料夾自動保存 JSON',
    aiPresetSavePlaceholder: '輸入風格檔名稱（例如：深夜閱讀模式）',
    aiPresetSaveBtn: '💾 儲存目前設定',
    aiPresetEmpty: '尚未儲存自訂風格檔，可於上方輸入名稱儲存，或直接請 AI 幫您命名歸檔。',
    aiPresetApplyBtn: '套用',
    aiPresetDeleteBtn: '刪除',
    aiPresetDeleteConfirmTitle: '刪除風格檔',
    aiPresetDeleteConfirmMsg: '確定要刪除風格檔「{name}」嗎？',
    aiPresetCountBadge: '{count} 套風格',
    aiPresetSavedToast: '✓ 已儲存風格檔並同步',
    aiPresetLoadedToast: '✓ 已載入風格檔：{name}',
    aiPresetDeletedToast: '✓ 已刪除風格檔',
    aiPresetQuotaErr: '無法儲存：已達風格檔數量上限或 Chrome 同步空間上限',
    aiFolderTitle: '自動備份資料夾（無須手動管理 JSON）',
    aiFolderHint: '建議選擇 OneDrive / Google Drive / iCloud 同步資料夾或本機文件夾，設定變更時自動更新 muzen-cursor-backup.json（不含 API Key）。',
    aiFolderStatusUnsupported: '瀏覽器不支援資料夾 API',
    aiFolderStatusUnbound: '未綁定資料夾',
    aiFolderStatusActive: '自動備份中：{name}',
    aiFolderStatusNeedsAuth: '需恢復授權：{name}',
    aiFolderBindBtn: '📁 選擇備份資料夾',
    aiFolderReauthBtn: '🔓 恢復自動備份授權',
    aiFolderSyncNowBtn: '🔄 立即同步',
    aiFolderRestoreBtn: '📥 從資料夾還原',
    aiFolderUnbindBtn: '解除綁定',
    aiFolderRestoreConfirmTitle: '從備份資料夾還原',
    aiFolderRestoreConfirmMsg: '將讀取 muzen-cursor-backup.json 並覆蓋目前設定與風格檔清單，確定要還原嗎？',
    aiFolderMsgSynced: '✓ 已自動寫入 muzen-cursor-backup.json',
    aiFolderMsgRestored: '✓ 已從備份資料夾還原設定與風格檔',
    aiFolderMsgUnbound: '已解除資料夾綁定（硬碟上原有備份檔不受影響）',
    aiFolderMsgFailed: '資料夾操作失敗：',
    aiActionSavePresetBtn: '💾 儲存為風格檔：{name}',
    aiActionApplyAndSavePresetBtn: '💾 套用微調並存為：{name}',
    aiActionLoadPresetBtn: '📂 載入風格檔：{name}',
    aiActionLoadAndTunePresetBtn: '📂 載入「{name}」並套用微調',
    aiActionDeletePresetBtn: '🗑️ 刪除風格檔：{name}',
    aiActionDoneBtn: '✓ 已完成',
    rearviewTitle: '剛才讀到',
    rearviewStatusPinnedResize: '已釘選（拖曳下緣調整高度）',
    rearviewStatusPinned: '已釘選',
    rearviewStatusPaused: '已暫停',
    rearviewPinTitle: '釘選 / 解除釘選 (p)',
    rearviewPinBtn: '📌 釘選 (p)',
    rearviewUnpinBtn: '📌 解除 (p)',
    rearviewCloseTitle: '關閉 (Esc)',
    rearviewResizeTitle: '拖曳調整後照鏡高度（雙擊還原）',
    rearviewJumpBackTitle: '點擊跳回剛才讀到的位置'
  },
  'en': {
    appName: 'Muzen Cursor',
    appSubtitle: 'Zen-like Reading Companion',
    masterSwitchLabel: 'Master Switch',
    masterSwitchSub: 'Enable/disable Muzen across all tabs',
    tabStatusActive: 'Current Tab: Active',
    tabStatusStandby: 'Current Tab: Standby (Press j to start)',
    tabStatusDeepSleep: 'Current Tab: Asleep (Double Esc to wake)',
    tabStatusDisabled: 'Master Switch is OFF',
    tabStatusExcluded: 'Current Site: Excluded',
    tabStatusLocal: 'Local Tab: Cannot inject extension',
    noticeDeepSleep: '💤 Tab Asleep (Double Esc to resume)',
    noticeWakeUp: '⚡ Muzen Cursor Active',
    noticePageBottom: 'Reached the end of passage',
    noticeWidgetBottom: 'Reached boundary of widget',
    noticeFlashNoMatch: '⚡ Flash: No match',
    noticeFlashEmpty: '⚡ No jump targets in view',
    languageLabel: 'Language',
    autoThemeLabel: 'Smart Adaptive Theme',
    autoThemeDesc: 'Automatically detect web background and calculate optimal cursor contrast palette',
    autoThemeActiveColor: 'Optimal Color Generated',
    darkThemeLabel: 'Dark Page Theme',
    lightThemeLabel: 'Light Page Theme',
    detectedDarkLabel: 'Current Page: Dark Mode',
    detectedLightLabel: 'Current Page: Light Mode',
    themeLabel: 'Color Theme',
    themeGruvboxDark: 'Gruvbox Dark (Classic Amber)',
    themeGruvboxLight: 'Gruvbox Light (Warm Cream)',
    themeTokyoNight: 'Tokyo Night (Midnight Blue)',
    themeNord: 'Nord (Arctic Frost)',
    themeCatppuccin: 'Catppuccin Mocha (Pastel Mauve)',
    themeEverforest: 'Everforest (Deep Forest)',
    themeIntellijDarcula: 'IntelliJ Darcula (Geek Gray)',
    themeIntellijLight: 'IntelliJ Light (Clean White)',
    themeDracula: 'Dracula (Vampire Purple)',
    themeMonokai: 'Monokai Pro (Neon Classic)',
    themeOneDark: 'One Dark (Atom Navy)',
    themeSolarizedDark: 'Solarized Dark (Solar Cyan)',
    themeRosePine: 'Rosé Pine (Vintage Bloom)',
    themeCyberpunk: 'Cyberpunk (Neon Mirage)',
    shapeLabel: 'Cursor Shape',
    shapeBlock: 'Solid Block',
    shapeHollow: 'Hollow Outline',
    shapeUnderline: 'Reading Underline',
    thicknessLabel: 'Cursor Thickness',
    thicknessPresetThin: '1px Ultra',
    thicknessPresetClassic: '1.5px Classic',
    thicknessPresetMedium: '2px Medium',
    thicknessPresetThick: '3px Bold',
    glowLabel: 'Cursor Glow (0 is Off)',
    glowOff: 'Off',
    glowOffDetail: '0 (Off)',
    effectsLabel: 'Motion Effects (Multi-select)',
    motionEffectsLabel: 'Motion Effects (Multi-select)',
    pulseEffectLabel: 'Idle Pulse (Single-choice)',
    pulseNone: 'Steady Glow',
    effectSmooth: 'Smooth Motion',
    effectBounce: 'Spring Effect',
    effectSmoothScroll: 'Smooth Scroll',
    effectBreathe: 'Zen Pulse',
    effectBlink: 'Classic Blink',
    trailStyleLabel: 'Trail Mode (Single Select)',
    trailStyleNone: 'None',
    effectSmear: 'Smear Cursor',
    effectTrail: 'Motion Trail',
    trailStyleLaser: 'Laser Beam',
    trailStyleSparkle: 'Sparkle Dust',
    trailStyleRibbon: 'Speed Ribbon',
    hintMotionDefault: 'Hover any option above to see what it does',
    hintEffectSmooth: 'Smooth Motion: Smoothly interpolates cursor transitions instead of snapping',
    hintEffectBounce: 'Elastic Bounce: Adds 3D perspective tilt and subtle spring overshoot',
    hintEffectSmoothScroll: 'Smooth Scroll: Glides the viewport smoothly during page/screen jumps',
    hintEffectCharge: 'Kinetic Charge: Builds energy on rapid keystrokes to boost glow and trails',
    hintEffectRearviewMirror: 'Rearview Mirror: Briefly previews your origin position on large page jumps',
    hintTrailNone: 'Disables all trail and smear effects for a clean, distraction-free view',
    hintTrailSmear: 'Smear Cursor: 4-corner spring physics creating a smooth, continuous liquid stretch',
    hintTrailTrail: 'Motion Trail: Leaves fading 3D trapezoid afterimages along the path',
    hintTrailLaser: 'Laser Beam: Cursor snaps instantly while firing a glowing beam behind',
    hintTrailSparkle: 'Sparkle Dust: Scatters glowing pixel particles along your movement path',
    hintTrailRibbon: 'Speed Ribbon: Traces clean, dual glowing lines along the cursor edges',
    hintPulseNone: 'Static Glow: Keeps the cursor steadily lit without pulsing when idle',
    hintPulseBlink: 'Classic Blink: Pulses the cursor in a classic terminal blink rhythm when idle',
    hintPulseBreathe: 'Zen Breathe: Gently breathes with a soft ambient glow when idle',
    effectCharge: 'Kinetic Charge',
    effectRearviewMirror: 'Scroll Peek',
    statusBarSectionLabel: 'Show Status Bar',
    statusBarSectionDesc: 'Display Vim mode & reading progress at bottom-right',
    statusBarAdvancedLabel: 'Advanced Reading Aids (Section & Time Left)',
    blacklistSectionLabel: 'Disable on Current Site',
    blacklistSectionDesc: 'Muzen will be deactivated on excluded sites to prevent interference',
    blacklistManage: '⚙️ Manage Excluded Sites',
    blacklistPlaceholder: 'One domain per line, e.g.:\ndocs.google.com\nmail.google.com\nnotion.so',
    blacklistSaveBtn: 'Save Excluded Sites',
    blacklistSavedBtn: '✓ Saved',
    blacklistDetecting: 'Detecting...',
    blacklistLocalTab: 'Local Page',
    pdfSectionLabel: 'PDF Interception (PDF.js)',
    pdfSectionDesc: 'Automatically open .pdf files inside Zen Reader',
    pdfConflictHint: 'Note: Conflicts may occur if Adobe Acrobat or another PDF extension is active. Please disable conflicting extensions for the best experience.',
    pdfOpenBtn: '📄 Open PDF Viewer',
    shortcutsTitle: 'Keyboard Shortcuts',
    shortcutHjkl: 'Char / Line Navigation',
    shortcutHalfPage: 'Half-page Down / Up',
    shortcutWbe: 'Smart Word Navigation (w/b/e)',
    shortcutLineBoundary: 'Line Start / First Char / End',
    shortcutDocBoundary: 'Document Start / End',
    shortcutVisual: 'Char / Line Visual / Yank',
    shortcutEscape: 'Light Standby / Deselect',
    shortcutEscapeDouble: 'Tab Sleep / Wake Toggle',
    shortcutToggle: 'Tab Sleep / Wake Toggle (Fallback)',
    shortcutFlash: 'Visual Hint Jump / Flash Search',
    shortcutJumpBack: 'Jump Back (Line / Exact)',
    shortcutOpenLink: 'Open Link / Open in New Tab',
    footerTip: 'Click any text on the page to anchor cursor',
    statusStartPrompt: 'Click text or press j to begin',
    statusCopiedChars: '✓ {count} chars yanked',
    statusCopiedLines: '✓ {count} lines yanked',
    statusCharsCount: '{count} chars',
    statusLinesCount: '{count} lines',
    statusMinutesLeft: '~{min}m left',
    statusLessMinute: '< 1m left',
    advancedSettingsBtn: 'Advanced Settings',
    resetDefaultsBtn: 'Reset to Defaults',
    resetDefaultsConfirm: 'Confirm Reset?',
    resetDefaultsSuccess: 'Restored Defaults',
    optionsTitle: 'Muzen Cursor Advanced Tuning',
    optionsSubtitle: 'Fine-tune physics damping, trapezoid bounce, and geometry parameters',
    exportJsonBtn: '📤 Export JSON',
    importJsonBtn: '📥 Import JSON',
    resetAllBtn: '↺ Restore All Defaults',
    groupGeometryTitle: 'Geometry & Appearance',
    groupGeometryDesc: 'Configure cursor outline thickness, border radius, and opacities',
    groupPhysicsTitle: 'Trapezoid & 3D Deformation Physics',
    groupPhysicsDesc: 'Signature 3D perspective bounce and jelly stretch ratios',
    groupTransitionTitle: 'Transition Dynamics & Spring Physics',
    groupTransitionDesc: 'Smooth transition durations and spring tension curve overshoot',
    groupAnimationTitle: 'Animation Rhythm & Motion Settle',
    groupAnimationDesc: 'Breathing pulse cycle, terminal blink rate, and motion settle delay',
    groupScrollTitle: 'Smooth Scrolling & Viewport Navigation',
    groupScrollDesc: 'Ease-Out Cubic scrolling duration and golden reading padding',
    sandboxTitle: 'Live Interactive Sandbox',
    sandboxDesc: 'Tweak values on the left to see instant updates. Test with h / j / k / l or the buttons below:',
    sandboxPara1: 'Zen-like reading with timeless clarity. As characters emerge from deep black canvas, trapezoid bounce physics grants each leap a gentle soul.',
    sandboxPara2: 'In an era of endless noise, return to pure Vim navigation with minimal hand travel. Tap h, j, k, l to feel the exquisite smooth damping.',
    sandboxPara3: 'Every soft breathing glow waits in stillness, staying brightly lit during movement, and resting gently at pause. Tune your numbers to reclaim pure focus.',
    sandboxPara4: 'Golden viewport margins guard your focus: as the cursor nears the bottom or top boundary, Ease-Out Cubic physics gently propels the viewport.',
    sandboxPara5: 'Press v to toggle Visual selection mode and highlight text with ease; press y to yank and Esc to dismiss, flowing seamlessly across the page.',
    sandboxPara6: 'Deep within long documents, stillness reigns. Damping and spring tension converge here, making every keystroke a delightful reading sensation.',
    fieldThickness: 'Cursor Thickness',
    hintThickness: 'Outline border width or underline height',
    fieldBorderRadius: 'Corner Radius',
    hintBorderRadius: 'Corner curvature for block and outline',
    fieldOutlineOffset: 'Outline Offset',
    hintOutlineOffset: 'Outward or inward offset for block outline',
    fieldGlowRadius: 'Glow Radius',
    hintGlowRadius: 'Ambient glow radius (0 to disable)',
    fieldBlockBgOpacity: 'Normal Block Opacity',
    hintBlockBgOpacity: 'Block fill opacity in NORMAL mode (0 - 1)',
    fieldVisualBgOpacity: 'Visual Selection Opacity',
    hintVisualBgOpacity: 'Highlight fill opacity in VISUAL mode (0 - 1)',
    fieldHollowBgOpacity: 'Hollow Background Opacity',
    hintHollowBgOpacity: 'Inner tint opacity for hollow shape (0 - 1)',
    fieldPerspective: '3D Perspective Depth',
    hintPerspective: 'Viewing distance: smaller values increase tilt intensity',
    fieldTiltAngleX: 'Horizontal Tilt Angle (X)',
    hintTiltAngleX: 'rotateY angle during horizontal movement (h/l/w/b)',
    fieldTiltAngleY: 'Vertical Tilt Angle (Y)',
    hintTiltAngleY: 'rotateX angle during vertical line jumps (j/k)',
    fieldScaleStretchX: 'Horizontal Stretch Ratio',
    hintScaleStretchX: 'Horizontal stretch factor upon moving left/right',
    fieldScaleSquishY: 'Horizontal Squish Ratio',
    hintScaleSquishY: 'Vertical compression factor upon moving left/right',
    fieldScaleStretchY: 'Vertical Stretch Ratio',
    hintScaleStretchY: 'Vertical stretch factor upon moving up/down',
    fieldScaleSquishX: 'Vertical Squish Ratio',
    hintScaleSquishX: 'Horizontal compression factor upon moving up/down',
    fieldDeformSettleMs: 'Deformation Settle Time',
    hintDeformSettleMs: 'Time before trapezoid springs back to flat rectangle',
    fieldSmoothDurationMs: 'Smooth Transition Duration',
    hintSmoothDurationMs: 'Basic transition time when spring bounce is disabled',
    fieldSpringDurationMs: 'Spring Transition Duration',
    hintSpringDurationMs: 'Overall animation duration for spring overshoot & settle',
    fieldSpringOvershoot: 'Spring Tension Overshoot',
    hintSpringOvershoot: 'Peak overshoot in cubic-bezier(0.34, X, 0.64, 1)',
    fieldBreatheDuration: 'Breathing Cycle Duration',
    hintBreatheDuration: 'Full inhale and exhale cycle time in seconds',
    fieldBreathePeakOpacity: 'Breathing Peak Opacity',
    hintBreathePeakOpacity: 'Max opacity at inhalation peak (0 - 1)',
    fieldBlinkDuration: 'Terminal Blink Period',
    hintBlinkDuration: 'Full on/off terminal blink duration in seconds',
    fieldMoveSettleDelayMs: 'Motion Settle Delay',
    hintMoveSettleDelayMs: 'Delay after stopping typing before resuming pulse/blink',
    fieldScrollDurationMs: 'Smooth Scroll Duration',
    hintScrollDurationMs: 'Total duration for Ease-Out Cubic smooth page scrolling',
    fieldViewportPaddingTop: 'Top Viewport Padding',
    hintViewportPaddingTop: 'Minimum distance from top edge before page scrolls',
    fieldViewportPaddingBottom: 'Bottom Viewport Padding',
    hintViewportPaddingBottom: 'Minimum distance from bottom edge before page scrolls',
    groupSmearTitle: 'Smear Cursor (Liquid Spring Physics)',
    groupSmearDesc: '4-corner independent spring-damper physics for continuous, fluid cursor stretching',
    fieldSmearStiffness: 'Leading Stiffness',
    hintSmearStiffness: 'Spring stiffness for leading corners toward motion direction (0.1 - 1.0)',
    fieldSmearTrailingStiffness: 'Trailing Stiffness',
    hintSmearTrailingStiffness: 'Spring stiffness for trailing corners; lower produces longer smear tails (0.05 - 1.0)',
    fieldSmearTrailingExponent: 'Trailing Exponent',
    hintSmearTrailingExponent: 'Angular stiffness falloff curve on diagonal moves; higher gives sharper tails (1.0 - 5.0)',
    fieldSmearDamping: 'Physics Damping',
    hintSmearDamping: 'Controls deceleration and subtle spring overshoot (0.1 - 0.99)',
    fieldSmearStopDistance: 'Stop Distance Threshold',
    hintSmearStopDistance: 'Stop physics simulation and snap to target below this pixel distance (px)',
    fieldSmearMaxLength: 'Max Smear Length',
    hintSmearMaxLength: 'Maximum stretch length on long jumps; 0 means unlimited (px)',

    groupTrailTitle: 'Motion Trail & Afterimages',
    groupTrailDesc: 'Leave behind fading luminous echoes that preserve 3D trapezoid perspective',
    fieldTrailMode: 'Trail Motion Mode',
    hintTrailMode: 'Cascade afterimages across each line or transition directly between endpoints',
    trailModeLine: 'Line Cascade (Pass through every line)',
    trailModeDirect: 'Direct Leap (Straight two-point transition)',
    fieldTrailCount: 'Trail Ghost Count',
    hintTrailCount: 'Number of discrete afterimage steps (2 - 8)',
    fieldTrailDurationMs: 'Trail Fade Duration',
    hintTrailDurationMs: 'Duration in milliseconds for ghosts to dissolve into the page (ms)',
    fieldTrailDecayExponent: 'Distance Decay Exponent',
    hintTrailDecayExponent: 'Higher values cause distant ghosts to fade out more sharply',
    fieldTrailMaxOpacity: 'Leading Ghost Opacity',
    hintTrailMaxOpacity: 'Peak initial opacity for the ghost nearest to cursor (0.1 - 1.0)',
    fieldTrailPreserveTrapezoid: 'Preserve 3D Trapezoid',
    hintTrailPreserveTrapezoid: 'Lock 3D perspective trapezoid deformation throughout ghost dissolution',
    groupCanvasTrailTitle: 'Laser / Sparkle / Ribbon (Canvas Effects)',
    groupCanvasTrailDesc: 'Fine-tune duration and intensity for Laser Beam, Sparkle Dust, and Speed Ribbon trails',
    fieldLaserDurationMs: 'Laser Duration',
    hintLaserDurationMs: 'Duration in ms for the laser beam to fade out completely',
    fieldLaserWidth: 'Laser Beam Width',
    hintLaserWidth: 'Base stroke thickness of the laser core (px)',
    fieldSparkleDensity: 'Sparkle Particle Density',
    hintSparkleDensity: 'Multiplier for particle count spawned along motion (0.3 - 2.5)',
    fieldRibbonDurationMs: 'Speed Ribbon Duration',
    hintRibbonDurationMs: 'Retention time for dual speed-ribbon edge lines (ms)',

    groupChargeTitle: 'Kinetic Charge & Overdrive',
    groupChargeDesc: 'Accumulate kinetic momentum on rapid keystrokes or long presses, cool down with smooth damping',
    fieldChargeStepImpulse: 'Step Charge Impulse',
    hintChargeStepImpulse: 'Kinetic charge gained per navigation keystroke (0.005 - 0.200, default 0.035)',
    fieldChargeThreshold: 'Overdrive White-hot Threshold',
    hintChargeThreshold: 'Charge ratio before white-hot core ignites (0.30 - 0.95, default 0.70)',
    fieldChargeDecayMs: 'Cooldown Decay Duration',
    hintChargeDecayMs: 'Milliseconds for overdrive heat to smoothly dissipate after key release (ms, default 800)',
    fieldChargeMaxGlow: 'Peak Overdrive Glow',
    hintChargeMaxGlow: 'Maximum outer bloom and halo radius at full charge (px, default 14)',
    fieldChargeTrailBoost: 'Peak Trail Count Boost',
    hintChargeTrailBoost: 'Extra discrete ghost echoes spawned at peak overdrive (default +3)',
    sandboxBgLabel: 'Page BG:',
    sandboxBgDark: '🌙 Dark BG',
    sandboxBgLight: '☀️ Light BG',
    sandboxThemeLabel: 'Theme:',
    sandboxShapeLabel: 'Cursor Shape:',
    sandboxTrailStyleLabel: 'Trail Mode:',
    padUpBtn: '↑ k (Up)',
    padLeftBtn: '← h (Left)',
    padRightBtn: 'l (Right) →',
    padDownBtn: '↓ j (Down)',
    padJumpBtn: 'w (Word)',
    padVisualBtn: 'v (Visual)',
    padYankBtn: 'y (Yank)',
    padEscBtn: 'Esc (Cancel)',
    diagPerspective: 'Perspective:',
    diagTilt: 'Tilt Angle:',
    diagSettleTime: 'Settle Time:',
    unitSeconds: 's',
    unitTension: 'tension',
    resetFieldTooltip: 'Reset to default',
    toastUpdated: '✓ Settings updated and synced to all tabs',
    toastFieldReset: 'Reset "{field}" to default',
    confirmResetAll: 'Are you sure you want to reset all advanced settings to defaults?',
    toastResetAll: '✓ All advanced settings reset to defaults',
    toastExportSuccess: '✓ Configuration exported (JSON)',
    toastImportSuccess: '✓ Successfully imported advanced settings',
    alertImportError: 'Import failed: Invalid JSON format',

    modalTitleConfirm: 'Confirmation',
    modalTitleResetAll: 'Reset All to Defaults',
    modalTitleResetKeys: 'Reset Keybindings',
    modalTitleError: 'Error',
    confirmResetKeysMsg: 'Are you sure you want to reset all shortcuts to their defaults? Your custom configurations will be overwritten.',
    modalBtnConfirm: 'Reset',
    modalBtnCancel: 'Cancel',
    modalBtnGotIt: 'Got it',

    popupTabAppearance: '🎨 Appearance',
    popupTabFeatures: '🛠️ Features',
    popupTabShortcuts: '⌨️ Shortcuts',
    tabAppearanceTitle: '🎨 Appearance & Stroke',
    tabPhysicsTitle: '⚡ Physics & Motion',
    tabEffectsTitle: '☄️ Effects & Overdrive',
    tabKeybindingsTitle: '⌨️ Keybindings & Sites',
    keybindingsSectionTitle: 'Keybindings & Conflict Resolution',
    keybindingsSectionDesc: 'Customize Vim navigation keys and resolve conflicts with YouTube, GitHub, and Gmail shortcuts',
    jumpModeSectionTitle: 'Jump Navigation Mode',
    jumpModeSectionDesc: "Configure behavior when double-pressing '' or ``",
    fieldJumpMode: 'Back Navigation',
    hintJumpMode: 'Choose between 2-point toggle or sequential stack history',
    jumpModeToggle: '2-Point Toggle (Vim Classic - Recommended)',
    jumpModeHistory: 'Sequential History Stack',
    fieldEnableJumpMenu: 'Neovim Floating Jump Menu',
    hintEnableJumpMenu: "Single-press ' or ` to reveal recent jump history, press 1-9 to jump directly",
    enableJumpMenuText: 'Enable Floating Menu HUD',
    horizontalNavSectionTitle: 'Horizontal Navigation & Line Boundaries',
    horizontalNavSectionDesc: 'Control how h / l behave when reaching the start or end of a visual line (similar to Vim whichwrap)',
    fieldHorizontalWrap: 'Auto-Wrap at Line Boundaries (whichwrap)',
    hintHorizontalWrap: 'When off (orthodox Vim default), h / l stop at the start and end of the current visual line; when on, cursor wraps to the previous or next line',
    horizontalWrapText: 'Allow h / l to wrap across line boundaries',
    conflictStrategyTitle: 'Web Shortcut Conflict Strategy',
    conflictStrategyDesc: 'Choose how Muzen Cursor intercepts keys when a web page has its own shortcuts',
    conflictModeActiveOnly: 'Only When Cursor Active (Recommended)',
    conflictModeActiveOnlyDesc: 'Pass keys to YouTube and Gmail when cursor is idle. Cursor intercepts keys only when active (via alt + v or click); pressing Esc releases keys back to the webpage immediately.',
    conflictModeAlways: 'Always Active (Classic Vim)',
    conflictModeAlwaysDesc: 'Always intercept single keys (may conflict with YouTube/Gmail built-in shortcuts).',
    conflictModeRequireModifier: 'Require Modifier (Alt Key)',
    conflictModeRequireModifierDesc: 'All navigation keys must be pressed with Alt (e.g., alt + j/k), 100% avoiding web shortcut clashes.',
    passthroughSitesTitle: 'Passthrough Sites List',
    passthroughSitesDesc: 'Single-key shortcuts pass directly to the webpage; press alt + v anytime to activate cursor',
    passthroughPlaceholder: 'One domain per line, e.g.:\ngithub.com\nyoutube.com\nmail.google.com\nnotion.so',
    savePassthroughBtn: 'Save Passthrough Sites',
    passthroughSavedBtn: '✓ Passthrough Sites Saved',
    siteRulesTitle: 'Site Rules & Compatibility',
    siteRulesDesc: 'Manage Passthrough Sites and Blacklist Excluded Sites side-by-side without conflicts',

    groupSystemKeysTitle: 'System & Activation',
    groupMoveKeysTitle: 'Cursor Movement',
    groupWordKeysTitle: 'Word Navigation & Line Boundaries',
    groupPageKeysTitle: 'Page Scrolling & Document Boundary',
    groupVisualKeysTitle: 'Visual Selection & Yank',
    groupLinkKeysTitle: 'Link Navigation',

    actionEscape: 'Light Sleep / Deselect',
    descEscape: 'Exit Visual selection or hide cursor into light sleep (keeps status bar active to resume with j)',
    actionEscapeDouble: 'Deep Sleep Toggle',
    descEscapeDouble: 'Deep sleep and hide status bar when active; wake up when asleep',
    actionToggleCursor: 'Fallback Deep Sleep Switch',
    descToggleCursor: 'Force toggle deep sleep or wake up (global fallback)',
    actionMoveLeft: 'Move Left',
    descMoveLeft: 'Move cursor left by one character',
    actionMoveRight: 'Move Right',
    descMoveRight: 'Move cursor right by one character',
    actionMoveUp: 'Move Up',
    descMoveUp: 'Move cursor up by one line',
    actionMoveDown: 'Move Down',
    descMoveDown: 'Move cursor down by one line',
    actionWordForward: 'Word Forward',
    descWordForward: 'Jump forward to the next word start',
    actionWordBackward: 'Word Backward',
    descWordBackward: 'Jump backward to previous word start',
    actionWordEnd: 'Word End',
    descWordEnd: 'Jump to end of current/next word',
    actionLineStart: 'Line Start',
    descLineStart: 'Jump to beginning of visual line',
    actionLineFirstNonBlank: 'First Non-Blank',
    descLineFirstNonBlank: 'Skip leading indentation to first non-whitespace character',
    actionLineEnd: 'Line End',
    descLineEnd: 'Jump to end of visual line',
    actionHalfPageDown: 'Half-page Down',
    descHalfPageDown: 'Scroll down by half a page',
    actionHalfPageUp: 'Half-page Up',
    descHalfPageUp: 'Scroll up by half a page',
    actionDocStart: 'Document Start',
    descDocStart: 'Jump to very beginning of document (gg)',
    actionDocEnd: 'Document End',
    descDocEnd: 'Jump to very end of document (G)',
    actionJumpBackLine: "Jump Back to Line ('')",
    descJumpBackLine: "Double-press ' to jump back to line start before last jump",
    actionJumpBackExact: 'Jump Back to Exact Character (``)',
    descJumpBackExact: 'Double-press ` to jump back to exact character position before last jump',
    actionVisualMode: 'Visual Selection Mode',
    descVisualMode: 'Toggle character highlight selection',
    actionVisualLineMode: 'Visual Line Selection Mode',
    descVisualLineMode: 'Select entire line with beam sweep animation',
    actionYank: 'Copy Selection (Yank)',
    descYank: 'Copy selected text to clipboard',
    actionOpenLink: 'Open Link',
    descOpenLink: 'Open link when cursor is over an anchor element',
    actionOpenLinkNewTab: 'Open Link in New Tab',
    descOpenLinkNewTab: 'Open link in a background tab when cursor is over an anchor element',
    actionFlashJump: 'Visual Hint Jump (Hint Mode)',
    descFlashJump: 'Show jump labels on visible paragraphs and floating widgets (press / to search)',
    actionFlashSearch: 'Flash Search Jump (flash.nvim)',
    descFlashSearch: 'Type characters to filter visible text and jump with conflict-free labels',
    statusLinkBadge: 'Link',
    statusMenuLightSleep: 'Light Sleep',
    statusMenuWakeCursor: 'Wake Cursor',
    statusMenuDeepSleep: 'Deep Sleep',
    statusMenuAdvancedBar: 'Advanced Status Bar',
    statusMenuHideBar: 'Hide Status Bar',
    statusMenuExcludeSite: 'Disable on This Site',
    statusMenuRestoreSite: 'Restore on This Site',
    statusMenuOpenOptions: 'Open Full Settings',
    noticeLightSleep: '💤 Light sleep (press j to wake)',
    noticeSiteExcluded: '🚫 Added site to excluded list',
    noticeStatusBarHidden: '🙈 Status bar hidden (re-enable in popup or settings)',

    recordKeyBtn: 'Record Key',
    recordingKeyPrompt: 'Press key combination...',
    clearKeyBtn: 'Disable',
    resetKeybindingsBtn: '↺ Reset Default Keys',
    keyConflictWarning: 'Key is already assigned to another action!',
    keyDisabledText: 'Disabled',
    toastKeybindingsReset: '✓ Keybindings restored to defaults',
    openKeybindingsSettingsBtn: 'Custom Keybindings & Conflicts',

    // 版本與更新 (Updater)
    versionLabel: 'Version',
    checkUpdateBtn: 'Check Update',
    checkingUpdate: 'Checking...',
    upToDate: 'Up to date',
    updateAvailable: 'Update available',
    downloadUpdateBtn: '⬇️ Download Latest (ZIP)',
    reloadExtensionBtn: '🔄 Reload Extension',
    updateCheckFailed: 'Failed to fetch update',
    updateTipSideload: 'After extracting and overwriting the folder, click Reload Extension to apply.',

    // AI Assistant & BYOK
    tabAiAssistantTitle: '✨ AI Assistant',
    aiByokSectionTitle: 'BYOK Connection & Key Vault',
    aiByokSectionDesc: 'Use your own API key to tune physics and visual settings conversationally',
    aiPrivacyNotice: 'API keys are encrypted locally in this browser only, never synced to the cloud, and excluded from JSON exports.',
    aiProviderLabel: 'AI Provider',
    aiModelLabel: 'Model ID',
    aiModelPlaceholder: 'Enter API key to load models, or type a model ID',
    aiFetchModelsBtn: '🔄 Load Models',
    aiFetchingModels: 'Loading available models...',
    aiModelsLoaded: '✓ Loaded {count} models. Please choose one.',
    aiModelsSelectPlaceholder: '— Select from {count} loaded models —',
    aiModelsEmpty: 'No models returned by this endpoint. Please type a model ID manually.',
    aiErrModelMissing: 'No model selected. Please load and select a model first.',
    aiBaseUrlLabel: 'Custom Base URL',
    aiBaseUrlPlaceholder: 'e.g. http://localhost:11434/v1',
    aiApiKeyLabel: 'API Key (leave blank to keep saved key)',
    aiApiKeyPlaceholder: 'Enter a new API key to save or overwrite',
    aiApiKeyOptionalPlaceholder: 'Optional (can be left blank for local Ollama)',
    aiEncryptionModeLabel: 'Local Encryption Mode',
    aiEncryptionTransparent: 'Transparent Local Encryption (no prompt)',
    aiEncryptionPassphrase: 'Passphrase Encryption (unlock per browser session)',
    aiPassphraseLabel: 'Passphrase',
    aiPassphrasePlaceholder: 'Set or enter passphrase',
    aiUnlockBannerText: 'Key vault is locked. Enter your passphrase to unlock AI chat:',
    aiUnlockBtn: '🔓 Unlock',
    aiLockBtn: '🔒 Lock',
    aiSaveByokBtn: '💾 Save Config & Key',
    aiTestConnBtn: '⚡ Test Connection',
    aiClearKeyBtn: '🗑️ Clear Key',
    aiClearKeyConfirmTitle: 'Clear Saved API Key',
    aiClearKeyConfirmMsg: 'Remove the locally encrypted API key for the current provider?',
    aiStatusNotConfigured: 'No Key Saved',
    aiStatusSavedTransparent: 'Encrypted Locally',
    aiStatusSavedPassphraseUnlocked: 'Unlocked (Passphrase)',
    aiStatusLocked: 'Vault Locked',
    aiStatusOptionalNoKey: 'Key Optional',
    aiMsgByokSaved: '✓ Connection config and encrypted key saved',
    aiMsgTestingConn: 'Testing connection...',
    aiMsgConnOk: '✓ Connection succeeded! Model responded normally',
    aiMsgConnFail: '✗ Connection failed: ',
    aiMsgKeyCleared: '✓ Cleared saved key for this provider',
    aiMsgUnlocked: '✓ Key vault unlocked',
    aiMsgUnlockFailed: '✗ Incorrect passphrase, failed to unlock',
    aiMsgLocked: '🔒 Key vault locked',
    aiMsgPassphraseRequired: 'Please enter a passphrase to enable passphrase encryption',
    aiMsgUnlockBeforeSwitch: 'Please unlock the vault before switching back to transparent encryption',
    aiChatSectionTitle: 'Conversational AI Tuning',
    aiChatSectionDesc: 'Describe your desired cursor feel, trail style, or reading vibe in plain words to preview and apply patches',
    aiChatWelcome: 'Hi! Tell me how you want the cursor to feel (e.g., "snappier with less delay", "soft zen breathing for late-night reading", or "bouncy jelly smear without a long tail") and I will suggest exact parameter tweaks.',
    aiChatInputPlaceholder: 'Describe your desired cursor feel or adjustment (Enter to send, Shift+Enter for newline)...',
    aiSendBtn: 'Send',
    aiCancelBtn: 'Stop',
    aiUndoBtn: '↩ Undo',
    aiClearChatBtn: 'Clear Chat',
    aiApplyPatchBtn: 'Apply Changes',
    aiAppliedPatchBtn: '✓ Applied',
    aiDiffHeader: 'Suggested Parameter Changes',
    aiDiffNoChanges: 'Current settings already match your request; no numeric changes needed.',
    aiThinkingText: 'Calculating physics and visual adjustments...',
    aiToastApplied: '✓ Applied AI patch and synced to sandbox',
    aiToastUndone: '↩ Restored previous configuration snapshot',
    aiErrVaultLocked: 'Key vault is locked. Please enter your passphrase above to unlock.',
    aiErrApiKeyMissing: 'No API key configured for this provider. Please enter and save one above.',
    aiErrRequestFailed: 'Request failed: ',
    aiChipSnappy: 'Make the cursor snappy and responsive with low latency',
    aiChipCalm: 'Tune for soft eye-friendly reading with a gentle zen breathing pulse',
    aiChipBouncy: 'Make it bouncy and jelly-like with a smooth but shorter smear tail',
    aiChipMinimal: 'Turn off extra trails and kinetic charge for minimal distraction-free focus',

    // Presets & Auto Folder Backup
    aiPresetsSectionTitle: 'Presets & Auto Folder Backup',
    aiPresetsSectionDesc: 'Synced via compact deltas to Chrome Sync, with optional auto-backup to a local/cloud-synced folder',
    aiPresetSavePlaceholder: 'Enter preset name (e.g. Late-night Reading)',
    aiPresetSaveBtn: '💾 Save Current',
    aiPresetEmpty: 'No saved presets yet. Save one above or ask the AI assistant to name and archive your current feel.',
    aiPresetApplyBtn: 'Apply',
    aiPresetDeleteBtn: 'Delete',
    aiPresetDeleteConfirmTitle: 'Delete Preset',
    aiPresetDeleteConfirmMsg: 'Delete saved preset "{name}"?',
    aiPresetCountBadge: '{count} presets',
    aiPresetSavedToast: '✓ Preset saved and synced',
    aiPresetLoadedToast: '✓ Loaded preset: {name}',
    aiPresetDeletedToast: '✓ Preset deleted',
    aiPresetQuotaErr: 'Cannot save: preset limit or Chrome Sync quota reached',
    aiFolderTitle: 'Auto-Backup Folder (Hands-free JSON)',
    aiFolderHint: 'Pick a OneDrive, Google Drive, iCloud, or local folder to auto-save muzen-cursor-backup.json on changes (excludes API keys).',
    aiFolderStatusUnsupported: 'Folder API unsupported',
    aiFolderStatusUnbound: 'No folder bound',
    aiFolderStatusActive: 'Auto-syncing: {name}',
    aiFolderStatusNeedsAuth: 'Re-authorize: {name}',
    aiFolderBindBtn: '📁 Choose Folder',
    aiFolderReauthBtn: '🔓 Resume Auto-Backup',
    aiFolderSyncNowBtn: '🔄 Sync Now',
    aiFolderRestoreBtn: '📥 Restore from Folder',
    aiFolderUnbindBtn: 'Unbind',
    aiFolderRestoreConfirmTitle: 'Restore from Backup Folder',
    aiFolderRestoreConfirmMsg: 'Read muzen-cursor-backup.json and overwrite current settings and presets?',
    aiFolderMsgSynced: '✓ Written to muzen-cursor-backup.json',
    aiFolderMsgRestored: '✓ Restored settings and presets from folder',
    aiFolderMsgUnbound: 'Folder unbound (existing backup file on disk is untouched)',
    aiFolderMsgFailed: 'Folder operation failed: ',
    aiActionSavePresetBtn: '💾 Save Preset: {name}',
    aiActionApplyAndSavePresetBtn: '💾 Apply & Save Preset: {name}',
    aiActionLoadPresetBtn: '📂 Load Preset: {name}',
    aiActionLoadAndTunePresetBtn: '📂 Load "{name}" + Tweaks',
    aiActionDeletePresetBtn: '🗑️ Delete Preset: {name}',
    aiActionDoneBtn: '✓ Done',
    rearviewTitle: 'Where you left off',
    rearviewStatusPinnedResize: 'Pinned (drag bottom edge to resize)',
    rearviewStatusPinned: 'Pinned',
    rearviewStatusPaused: 'Paused',
    rearviewPinTitle: 'Pin / Unpin (p)',
    rearviewPinBtn: '📌 Pin (p)',
    rearviewUnpinBtn: '📌 Unpin (p)',
    rearviewCloseTitle: 'Close (Esc)',
    rearviewResizeTitle: 'Drag to resize height (double-click to reset)',
    rearviewJumpBackTitle: 'Click to jump back to previous position'
  },
  'ja': {
    appName: 'Muzen Cursor',
    appSubtitle: '霧前禅夢、文字の如く初む',
    masterSwitchLabel: '主電源',
    masterSwitchSub: '全タブでの有効・無効を制御',
    tabStatusActive: '現在のタブ：正常に動作中',
    tabStatusStandby: '現在のタブ：待機中（jキーで開始）',
    tabStatusDeepSleep: '現在のタブ：スリープ中（Esc 2回で復帰）',
    tabStatusDisabled: '主電源がオフです',
    tabStatusExcluded: '現在のサイト：除外リスト内',
    tabStatusLocal: 'ローカルタブ：拡張機能無効',
    noticeDeepSleep: '💤 このタブをスリープ（Esc 2回で復帰）',
    noticeWakeUp: '⚡ カーソルを復帰しました',
    noticePageBottom: '巻末に到達しました',
    noticeWidgetBottom: 'ウィジェットの境界に到達しました',
    noticeFlashNoMatch: '⚡ Flash: 一致なし',
    noticeFlashEmpty: '⚡ 画面内にジャンプ先がありません',
    languageLabel: '表示言語',
    autoThemeLabel: 'スマート感知テーマ',
    autoThemeDesc: 'ページの明暗背景を自動感知し、最適なコントラスト配色を演算します',
    autoThemeActiveColor: '最適カラー自動生成',
    darkThemeLabel: 'ダークページ用テーマ',
    lightThemeLabel: 'ライトページ用テーマ',
    detectedDarkLabel: '現在のページ：ダークモード',
    detectedLightLabel: '現在のページ：ライトモード',
    themeLabel: 'カラースキーム',
    themeGruvboxDark: 'Gruvbox Dark（琥珀）',
    themeGruvboxLight: 'Gruvbox Light（生成り）',
    themeTokyoNight: 'Tokyo Night（夜桜藍）',
    themeNord: 'Nord（極北氷原）',
    themeCatppuccin: 'Catppuccin Mocha（薄紅藤）',
    themeEverforest: 'Everforest（常盤森）',
    themeIntellijDarcula: 'IntelliJ Darcula（漆黒）',
    themeIntellijLight: 'IntelliJ Light（純白）',
    themeDracula: 'Dracula（吸血鬼）',
    themeMonokai: 'Monokai Pro（電光）',
    themeOneDark: 'One Dark（星夜藍）',
    themeSolarizedDark: 'Solarized Dark（深碧）',
    themeRosePine: 'Rosé Pine（微睡み薔薇）',
    themeCyberpunk: 'Cyberpunk（電脳幻夜）',
    shapeLabel: 'カーソル形状',
    shapeBlock: 'ソリッドブロック (Block)',
    shapeHollow: 'ホローアウトライン (Hollow)',
    shapeUnderline: 'アンダーライン (Underline)',
    thicknessLabel: 'カーソルの太さ',
    thicknessPresetThin: '1px 極細',
    thicknessPresetClassic: '1.5px 定番',
    thicknessPresetMedium: '2px 標準',
    thicknessPresetThick: '3px 太字',
    glowLabel: 'カーソル光彩（0で無効）',
    glowOff: 'なし',
    glowOffDetail: '0 (無光彩)',
    effectsLabel: 'モーション効果 (複数選択可)',
    motionEffectsLabel: '移動エフェクト (複数選択可)',
    pulseEffectLabel: '静止時の脈動 (単一選択)',
    pulseNone: '常時微光',
    effectSmooth: 'スムーズ移動',
    effectBounce: 'バネ効果',
    effectSmoothScroll: 'スムーズスクロール',
    effectBreathe: '禅の呼吸',
    effectBlink: 'クラシック点滅',
    trailStyleLabel: 'トレイルモード (単一選択)',
    trailStyleNone: 'なし',
    effectSmear: 'Smear カーソル',
    effectTrail: '流光残像',
    trailStyleLaser: 'レーザー軌跡',
    trailStyleSparkle: '星屑パーティクル',
    trailStyleRibbon: 'スピードライン',
    hintMotionDefault: '上の項目にカーソルを合わせると効果の説明が表示されます',
    hintEffectSmooth: 'スムーズ移動：移動時に滑らかなトランジションアニメーションを適用します',
    hintEffectBounce: 'バウンス効果：移動時に3Dパース傾斜と弾性オーバーシュートを加えます',
    hintEffectSmoothScroll: 'スムーズスクロール：ページ送り時に画面を滑らかにスクロールします',
    hintEffectCharge: 'キネティックチャージ：連打でエネルギーを蓄積し発光や軌跡を強化します',
    hintEffectRearviewMirror: 'バックミラー：大きなジャンプ時に移動元の位置を隅にプレビュー表示します',
    hintTrailNone: 'すべてのトレイル・残像効果をオフにしてシンプルな表示にします',
    hintTrailSmear: 'Smearカーソル：4頂点バネ物理で滑らかな連続的伸びを実現します',
    hintTrailTrail: '流光残像：移動経路に沿ってフェードアウトする3D台形の残像を残します',
    hintTrailLaser: 'レーザー軌跡：始点と終点の間に発光するレーザービームを描画します',
    hintTrailSparkle: '星屑パーティクル：移動経路に沿って光るピクセル粒子を散らします',
    hintTrailRibbon: 'スピードライン：カーソル上下の軌跡を追うシャープな2本のラインを描画します',
    hintPulseNone: '常時点灯：静止時に点滅せず安定した光を保ちます',
    hintPulseBlink: 'クラシック点滅：静止時にターミナル風の点滅リズムで現在地を示します',
    hintPulseBreathe: '呼吸パルス：静止時に柔らかな光の呼吸アニメーションを行います',
    effectCharge: '動能チャージ',
    effectRearviewMirror: 'スクロール回顧',
    statusBarSectionLabel: 'ステータスバーを表示',
    statusBarSectionDesc: '画面右下に現在のVimモードと読書進捗を表示',
    statusBarAdvancedLabel: '高度な読書支援 (章見出し・残り時間)',
    blacklistSectionLabel: 'このサイトで無効化',
    blacklistSectionDesc: '除外リスト内のドメインではカーソルを自動休止します',
    blacklistManage: '⚙️ 除外リストの管理',
    blacklistPlaceholder: '1行に1ドメインを入力（例）：\ndocs.google.com\nmail.google.com\nnotion.so',
    blacklistSaveBtn: 'リストを保存',
    blacklistSavedBtn: '✓ 保存完了',
    blacklistDetecting: '検出中...',
    blacklistLocalTab: 'ローカルページ',
    pdfSectionLabel: 'PDFリーダー統合 (PDF.js)',
    pdfSectionDesc: '有効時、.pdfファイルを開くと禅リーダーで起動します',
    pdfConflictHint: 'ヒント：Adobe Acrobat などの PDF 拡張機能と競合する可能性があります。最適な体験のために競合する拡張機能を無効にすることをお勧めします。',
    pdfOpenBtn: '📄 PDFリーダーを開く',
    shortcutsTitle: 'ショートカット案内',
    shortcutHjkl: '文字 / 行 移動',
    shortcutHalfPage: '半ページ下 / 上移動',
    shortcutWbe: '単語移動 / 語尾へ',
    shortcutLineBoundary: '行頭 / 非空白先頭 / 行末へ',
    shortcutDocBoundary: '文書の先頭 / 末尾',
    shortcutVisual: '文字 / 行選択 / コピー',
    shortcutEscape: '浅い待機 / 選択解除',
    shortcutEscapeDouble: 'このタブをスリープ / 復帰',
    shortcutToggle: 'このタブをスリープ / 復帰 (予備)',
    shortcutFlash: '画面ラベルジャンプ / Flash 検索',
    shortcutJumpBack: '前の位置へ戻る (行頭 / 正確)',
    shortcutOpenLink: 'リンクを開く / 新しいタブで開く',
    footerTip: 'テキストをクリックして読書アンカーを設定',
    statusStartPrompt: 'クリックまたは j で開始',
    statusCopiedChars: '✓ {count} 文字をコピーしました',
    statusCopiedLines: '✓ {count} 行をコピーしました',
    statusCharsCount: '{count} 文字',
    statusLinesCount: '{count} 行',
    statusMinutesLeft: '残り ~{min} 分',
    statusLessMinute: '< 1 分',
    advancedSettingsBtn: '高度な設定',
    resetDefaultsBtn: '初期設定に戻す',
    resetDefaultsConfirm: '初期化しますか？',
    resetDefaultsSuccess: '初期値に戻しました',
    optionsTitle: 'Muzen Cursor 高度な数値調整',
    optionsSubtitle: '物理減衰、台形バウンス、幾何学パラメータを自在に入力・調整',
    exportJsonBtn: '📤 JSONをエクスポート',
    importJsonBtn: '📥 JSONをインポート',
    resetAllBtn: '↺ すべて初期値に戻す',
    groupGeometryTitle: '幾何学的外観と筆跡 (Geometry & Appearance)',
    groupGeometryDesc: 'カーソルの輪郭の太さ、角丸、透明度を制御',
    groupPhysicsTitle: '台形バウンスと3D透視物理 (Trapezoid & 3D Deformation)',
    groupPhysicsDesc: '独自の3D立体傾斜とゼリー状伸縮比率',
    groupTransitionTitle: 'スムーズ遷移とスプリング物理 (Transition & Spring Physics)',
    groupTransitionDesc: '変位遷移時間とスプリング張力曲線の反発強度',
    groupAnimationTitle: 'アニメーションリズムと静止タイマー (Animation & Rhythm)',
    groupAnimationDesc: '呼吸光の周期、点滅頻度、移動後の安定化遅延',
    groupScrollTitle: 'スムーズスクロールと視界領域 (Scrolling & Viewport)',
    groupScrollDesc: 'Ease-Out Cubicスクロール時間と快適な読書マージン',
    sandboxTitle: 'リアルタイム物理サンドボックス',
    sandboxDesc: '左側の数値を変更すると即座に反映。h / j / k / l やボタンでテストできます：',
    sandboxPara1: '霧前禅夢、文字の如く初む。深遠なる黒の余白に文字が浮かび、台形物理の弾性バウンスが跳躍に生命を吹き込みます。',
    sandboxPara2: '騒々しい情報化時代において、手首の負担を抑えるVimキーナビゲーションへ回帰。h、j、k、lで極上の滑らかさを体験。',
    sandboxPara3: '静寂の中に宿る微光の呼吸は、移動時に明るく常駐し、停止時に優しく息づきます。数値を自由に調合し、集中力を取り戻しましょう。',
    sandboxPara4: '黄金視界マージンが読書を守護。カーソルが上下の端に近づくと、Ease-Out Cubic物理エンジンが視界を滑らかに押し広げます。',
    sandboxPara5: 'vキーでVisual選択モードに切り替え、範囲選択も思いのまま。yでコピー、Escで即座に解除し、途切れない読書体験へ。',
    sandboxPara6: '長文の深淵に広がる静寂。減衰とスプリング張力が調和し、指先ひとつで極上の快適さと美しさを届牢します。',
    fieldThickness: 'カーソルの太さ/線幅 (Thickness)',
    hintThickness: '枠線の太さまたは下線の高さ',
    fieldBorderRadius: '角丸半径 (Border Radius)',
    hintBorderRadius: 'ブロックと枠線の角の滑らかさ',
    fieldOutlineOffset: '枠線オフセット (Outline Offset)',
    hintOutlineOffset: 'ソリッドブロック枠線の内外オフセット',
    fieldGlowRadius: '光彩拡散半径 (Glow Radius)',
    hintGlowRadius: '周辺グロー光彩半径 (0で無効)',
    fieldBlockBgOpacity: 'NORMAL モード背景透明度',
    hintBlockBgOpacity: 'ブロック塗りつぶし不透明度 (0 ~ 1)',
    fieldVisualBgOpacity: 'VISUAL 選択背景透明度',
    hintVisualBgOpacity: '文字選択ハイライト不透明度 (0 ~ 1)',
    fieldHollowBgOpacity: 'ホロー内部背景透明度',
    hintHollowBgOpacity: '中空形状の内側淡色透明度 (0 ~ 1)',
    fieldPerspective: '3D 透視深度 (Perspective)',
    hintPerspective: '3D視点距離。値が小さいほど立体傾斜が強くなります',
    fieldTiltAngleX: '水平移動傾斜角 (Tilt Angle X)',
    hintTiltAngleX: '左右移動 (h/l/w/b) の rotateY 傾斜角度',
    fieldTiltAngleY: '垂直改行傾斜角 (Tilt Angle Y)',
    hintTiltAngleY: '上下行移動 (j/k) の rotateX 傾斜角度',
    fieldScaleStretchX: '水平伸張倍率 (Stretch X)',
    hintScaleStretchX: '左右移動瞬間の水平方向引き伸ばし比率',
    fieldScaleSquishY: '垂直圧縮比率 (Squish Y)',
    hintScaleSquishY: '左右移動瞬間の垂直方向押しつぶし比率',
    fieldScaleStretchY: '垂直伸張倍率 (Stretch Y)',
    hintScaleStretchY: '上下移動瞬間の垂直方向引き伸ばし比率',
    fieldScaleSquishX: '水平圧縮比率 (Squish X)',
    hintScaleSquishX: '上下移動瞬間の水平方向縮小比率',
    fieldDeformSettleMs: '変形復帰時間 (Settle Time)',
    hintDeformSettleMs: '台形から通常矩形に復元する遅延ミリ秒',
    fieldSmoothDurationMs: '通常スムーズ遷移時間 (Smooth Duration)',
    hintSmoothDurationMs: 'スプリング無効時の基本スムーズ遷移時間',
    fieldSpringDurationMs: 'スプリング反発遷移時間 (Spring Duration)',
    hintSpringDurationMs: 'バネ効果有効時の衝動・反発アニメーション時間',
    fieldSpringOvershoot: 'スプリング張力係数 (Overshoot)',
    hintSpringOvershoot: 'Cubic-bezier(0.34, X, 0.64, 1) 反発強度',
    fieldBreatheDuration: '呼吸光サイクル周期 (Breathe Duration)',
    hintBreatheDuration: '吸気から呼気までの完全な1サイクル秒数',
    fieldBreathePeakOpacity: '呼吸光ピーク不透明度 (Peak Opacity)',
    hintBreathePeakOpacity: '最も明るい瞬間の最大不透明度 (0 ~ 1)',
    fieldBlinkDuration: '点滅サイクル周期 (Blink Duration)',
    hintBlinkDuration: 'ターミナル点滅の完全な点滅周期秒数',
    fieldMoveSettleDelayMs: '移動安定化遅延 (Move Settle Delay)',
    hintMoveSettleDelayMs: '入力停止後、点滅や呼吸を再開するまでの遅延',
    fieldScrollDurationMs: 'スムーズスクロール時間 (Scroll Duration)',
    hintScrollDurationMs: 'Ease-Out Cubic 物理スムーズスクロール総時間',
    fieldViewportPaddingTop: '視界上部マージン (Padding Top)',
    hintViewportPaddingTop: 'カーソルが上端に近づいた際に自動追従する距離',
    fieldViewportPaddingBottom: '視界下部マージン (Padding Bottom)',
    hintViewportPaddingBottom: 'カーソルが下端に近づいた際に自動追従する距離',
    groupSmearTitle: 'Smear Cursor 連続変形トレイル (Liquid Physics)',
    groupSmearDesc: '4頂点の独立したバネ・ダンパー物理演算により連続的で滑らかな伸びを描画します',
    fieldSmearStiffness: '先端コーナー剛性 (Leading Stiffness)',
    hintSmearStiffness: '進行方向側の頂点のバネ剛性。高いほど素早く目標に到達します (0.1 - 1.0)',
    fieldSmearTrailingStiffness: '追従コーナー剛性 (Trailing Stiffness)',
    hintSmearTrailingStiffness: '後方側の頂点のバネ剛性。低いほど長いトレイルになります (0.05 - 1.0)',
    fieldSmearTrailingExponent: '角度減衰指数 (Trailing Exponent)',
    hintSmearTrailingExponent: '斜め移動時の側面コーナー剛性カーブ。高いほど鋭い尾になります (1.0 - 5.0)',
    fieldSmearDamping: '物理ダンピング係数 (Damping)',
    hintSmearDamping: '減速とわずかなオーバーシュートを制御します (0.1 - 0.99)',
    fieldSmearStopDistance: '収束停止しきい値 (Stop Distance)',
    hintSmearStopDistance: '目標との距離がこのピクセル値未満になると演算を停止します (px)',
    fieldSmearMaxLength: '最大トレイル長 (Max Length)',
    hintSmearMaxLength: '長距離ジャンプ時の最大伸縮長を制限します。0で無制限 (px)',

    groupTrailTitle: '流光残像と動態トレイル (Motion Trail & Afterimage)',
    groupTrailDesc: '移動時に遠くほど薄れ、3D台形パースペクティブを保持した流麗な残像を生成',
    fieldTrailMode: '残像トレイルモード (Trail Mode)',
    hintTrailMode: '行移動時に各行を流れるように通過するか、始点終点の直線遷移かを選択',
    trailModeLine: '逐行流光（行ごとに流れるカスケード）',
    trailModeDirect: '二点跳躍（始点・終点の直線トランジション）',
    fieldTrailCount: '残像ステップ数 (Trail Count)',
    hintTrailCount: '生成される残像の階数 (2 ~ 8 段階)',
    fieldTrailDurationMs: '残像消失時間 (Trail Duration)',
    hintTrailDurationMs: '残像が出現してから完全に消失するまでのミリ秒 (ms)',
    fieldTrailDecayExponent: '距離減衰指数 (Decay Exponent)',
    hintTrailDecayExponent: '値が大きいほど、カーソルから離れた残像がより急峻にフェードアウト',
    fieldTrailMaxOpacity: '最前面残像の不透明度 (Peak Opacity)',
    hintTrailMaxOpacity: 'カーソルに最も近い残像の初期不透明度 (0.1 ~ 1.0)',
    fieldTrailPreserveTrapezoid: '3D台形パースを保持 (Preserve Trapezoid)',
    hintTrailPreserveTrapezoid: '残像が消えるまで台形の立体パースペクティブ傾斜角を固定保持',
    groupCanvasTrailTitle: 'レーザー / 星屑 / スピードライン微調整 (Canvas Effects)',
    groupCanvasTrailDesc: 'レーザー軌跡、星屑パーティクル、スピードラインの持続時間や強度を調整します',
    fieldLaserDurationMs: 'レーザー持続時間 (Laser Duration)',
    hintLaserDurationMs: 'レーザーが発射されてから完全に消えるまでの時間 (ms)',
    fieldLaserWidth: 'レーザー光線幅 (Laser Width)',
    hintLaserWidth: 'レーザー中心線の基本太さ (px)',
    fieldSparkleDensity: '星屑パーティクル密度 (Sparkle Density)',
    hintSparkleDensity: '移動時に放出されるパーティクル数の倍率 (0.3 - 2.5)',
    fieldRibbonDurationMs: 'スピードライン残存時間 (Ribbon Duration)',
    hintRibbonDurationMs: 'スピードラインの上下軌跡が残る時間 (ms)',

    groupChargeTitle: '動能チャージと過負荷オーバードライブ (Kinetic Charge & Overdrive)',
    groupChargeDesc: '高速連打や長押しでエネルギーを蓄積し、光沢と残像を強化。離すと滑らかに放熱',
    fieldChargeStepImpulse: 'チャージレート/ステップ衝量 (Step Impulse)',
    hintChargeStepImpulse: '1回の打鍵で注入されるエネルギー増量 (0.005 ~ 0.200、初期値 0.035)',
    fieldChargeThreshold: '白熱オーバードライブ閾値 (Overdrive Threshold)',
    hintChargeThreshold: '白色コア発光が始まるチャージ比率 (0.30 ~ 0.95、初期値 0.70)',
    fieldChargeDecayMs: '冷却放熱時間 (Cooldown Decay)',
    hintChargeDecayMs: 'キーを離してから常態に復帰するまでのミリ秒 (ms、初期値 800)',
    fieldChargeMaxGlow: 'オーバードライブ発光ピーク (Overdrive Glow)',
    hintChargeMaxGlow: 'フルチャージ時の最大光輪拡散半径 (px、初期値 14)',
    fieldChargeTrailBoost: 'フルチャージ残像ブースト (Trail Boost)',
    hintChargeTrailBoost: 'ピーク時に追加生成される流光残像ステップ数 (初期値 +3)',
    sandboxBgLabel: 'ページ背景：',
    sandboxBgDark: '🌙 ダーク背景',
    sandboxBgLight: '☀️ ライト背景',
    sandboxThemeLabel: 'カラースキーム：',
    sandboxShapeLabel: 'カーソル形状：',
    sandboxTrailStyleLabel: 'トレイルモード：',
    padUpBtn: '↑ k (上行)',
    padLeftBtn: '← h (左字)',
    padRightBtn: 'l (右字) →',
    padDownBtn: '↓ j (下行)',
    padJumpBtn: 'w (単語)',
    padVisualBtn: 'v (選択)',
    padYankBtn: 'y (コピー)',
    padEscBtn: 'Esc (解除)',
    diagPerspective: '透視深度:',
    diagTilt: '傾斜角度:',
    diagSettleTime: '復帰時間:',
    unitSeconds: '秒 (s)',
    unitTension: '張力',
    resetFieldTooltip: 'デフォルトに戻す',
    toastUpdated: '✓ 設定が更新され、全タブに同期されました',
    toastFieldReset: '「{field}」をデフォルトに戻しました',
    confirmResetAll: 'すべての高度な設定をデフォルトに戻してもよろしいですか？',
    toastResetAll: '✓ すべての高度な設定をデフォルトに戻しました',
    toastExportSuccess: '✓ 設定をエクスポートしました (JSON)',
    toastImportSuccess: '✓ 高度な設定をインポートしました',
    alertImportError: 'インポート失敗：無効な JSON 形式です',

    modalTitleConfirm: '操作の確認',
    modalTitleResetAll: 'すべての設定を初期化',
    modalTitleResetKeys: 'キー割り当ての初期化',
    modalTitleError: 'エラー',
    confirmResetKeysMsg: 'すべてのショートカット設定を初期値に戻してもよろしいですか？現在のカスタム設定は上書きされます。',
    modalBtnConfirm: '初期化する',
    modalBtnCancel: 'キャンセル',
    modalBtnGotIt: '了解',

    popupTabAppearance: '🎨 外観・動態',
    popupTabFeatures: '🛠️ 閲覧機能',
    popupTabShortcuts: '⌨️ ショートカット',
    tabAppearanceTitle: '🎨 外観と筆致',
    tabPhysicsTitle: '⚡ 物理とモーション',
    tabEffectsTitle: '☄️ エフェクトと過負荷',
    tabKeybindingsTitle: '⌨️ キー設定とサイト管理',
    keybindingsSectionTitle: 'ショートカットキー設定と競合回避',
    keybindingsSectionDesc: 'Vim移動キーを自由にカスタマイズし、YouTubeやGitHub、Gmail等の独自ショートカットとの衝突を防止します',
    jumpModeSectionTitle: 'ジャンプ・復帰モード設定',
    jumpModeSectionDesc: "'' または `` を2回押した時の動作を設定します",
    fieldJumpMode: '復帰ナビゲーション',
    hintJumpMode: '2点間のトグル往復か、履歴スタックを順に戻るかを選択',
    jumpModeToggle: '2点間トグル切替 (Vim標準 - 推奨)',
    jumpModeHistory: '履歴スタックを順に戻る',
    fieldEnableJumpMenu: 'Neovim風 フローティングジャンプメニュー',
    hintEnableJumpMenu: "' または ` キーを1回押して待つとジャンプ履歴が表示され、1-9キーで即座に移動可能",
    enableJumpMenuText: 'フローティングHUDメニューを有効化',
    horizontalNavSectionTitle: '水平移動と行境界 (Horizontal Navigation)',
    horizontalNavSectionDesc: 'h / l の左右移動で行頭・行末に達した際の挙動を設定します（Vim の whichwrap 相当）',
    fieldHorizontalWrap: '行境界での自動折り返し (Line Wrap / whichwrap)',
    hintHorizontalWrap: 'オフ時は純正 Vim と同様に現在の視覚行の行頭・行末で停止します。オンにすると前後の行へ自動的に移動します',
    horizontalWrapText: 'h / l で行頭・行末を越えて自動改行移動を許可',
    conflictStrategyTitle: 'Webショートカット衝突防止戦略',
    conflictStrategyDesc: 'ページ独自のショートカットが存在する場合の動作ポリシーを選択します',
    conflictModeActiveOnly: 'カーソル起動時のみ有効 (推奨)',
    conflictModeActiveOnlyDesc: '普段はキーをYouTubeやGmailにそのまま通し、起動キー(alt + v)またはクリック時のみVimキーが動作。Escで非表示にすると即座にページへ返却します。',
    conflictModeAlways: '常時有効モード (クラシック Vim)',
    conflictModeAlwaysDesc: 'カーソル状態に関わらず常にキーを捕捉します（YouTube等の独自キーと競合する可能性があります）。',
    conflictModeRequireModifier: '修飾キー併用モード (Alt キー)',
    conflictModeRequireModifierDesc: '全ての移動キーにAltの併用を必須とし、Webページの単一キーとの衝突を100%防止します。',
    passthroughSitesTitle: 'キー直通サイトリスト (Passthrough Sites)',
    passthroughSitesDesc: 'このリスト内のドメインでは単一キーをWebページへ優先。誤クリックを防ぎ、alt + v でいつでも起動可能',
    passthroughPlaceholder: '1行に1ドメインを入力（例）：\ngithub.com\nyoutube.com\nmail.google.com\nnotion.so',
    savePassthroughBtn: '直通リストを保存',
    passthroughSavedBtn: '✓ 直通リスト保存完了',
    siteRulesTitle: 'サイト規則と互換性管理',
    siteRulesDesc: '「キー直通リスト」と「完全無効化リスト」を同一画面で一括管理し、競合を解消します',

    groupSystemKeysTitle: 'システムと起動制御',
    groupMoveKeysTitle: '文字・行移動',
    groupWordKeysTitle: '単語移動と行境界',
    groupPageKeysTitle: 'ページスクロールと文書境界',
    groupVisualKeysTitle: 'Visual選択とコピー',
    groupLinkKeysTitle: 'リンクとナビゲーション',

    actionEscape: '浅いスリープ / 選択解除',
    descEscape: 'Visual選択を解除、またはカーソルを非表示にして浅いスリープへ (ステータスバー維持、jキーで復帰)',
    actionEscapeDouble: '深いスリープ双方向トグル',
    descEscapeDouble: '起動時はステータスバーを含め深いスリープへ、スリープ時は即座に再起動',
    actionToggleCursor: '予備の深いスリープ切替',
    descToggleCursor: '深いスリープまたは再起動を強制切替 (予備スイッチ)',
    actionMoveLeft: '左へ移動',
    descMoveLeft: 'カーソルを1文字左へ移動',
    actionMoveRight: '右へ移動',
    descMoveRight: 'カーソルを1文字右へ移動',
    actionMoveUp: '上へ移動',
    descMoveUp: 'カーソルを1行上へ移動',
    actionMoveDown: '下へ移動',
    descMoveDown: 'カーソルを1行下へ移動',
    actionWordForward: '次の単語へ',
    descWordForward: '次の単語の先頭へジャンプ',
    actionWordBackward: '前の単語へ',
    descWordBackward: '前の単語の先頭へ戻る',
    actionWordEnd: '単語の末尾へ',
    descWordEnd: '現在または次の単語の末尾へジャンプ',
    actionLineStart: '行頭へジャンプ',
    descLineStart: '現在の行の先頭へ瞬時に移動',
    actionLineFirstNonBlank: '行の最初の非空白文字へ',
    descLineFirstNonBlank: '先頭のインデントを飛ばして最初の文字へ移動',
    actionLineEnd: '行末へジャンプ',
    descLineEnd: '現在の行の末尾へ瞬時に移動',
    actionHalfPageDown: '半ページ下へ',
    descHalfPageDown: '画面を半ページ分下へ進める',
    actionHalfPageUp: '半ページ上へ',
    descHalfPageUp: '画面を半ページ分上へ戻す',
    actionDocStart: '文書の先頭へ (gg)',
    descDocStart: 'g を連続2回押して文書の最上部へ',
    actionDocEnd: '文書の末尾へ (G)',
    descDocEnd: '文書の最下部へ直接ジャンプ',
    actionJumpBackLine: "前の行頭へ戻る ('')",
    descJumpBackLine: "' を2回連続で押して直前のジャンプ位置の行頭へ戻る",
    actionJumpBackExact: '前の文字位置へ戻る (``)',
    descJumpBackExact: '` を2回連続で押して直前のジャンプの精確な文字位置へ戻る',
    actionVisualMode: 'Visual選択モード',
    descVisualMode: '文字のハイライト選択を開始/終了',
    actionVisualLineMode: 'Visual Line 行選択モード',
    descVisualLineMode: '行全体を選択しビーム展開アニメーションを表示',
    actionYank: '選択文字をコピー (Yank)',
    descYank: '選択範囲のテキストをクリップボードにコピー',
    actionOpenLink: 'リンクを開く',
    descOpenLink: 'カーソルがリンク上にあるときリンクを開く',
    actionOpenLinkNewTab: '新しいタブでリンクを開く',
    descOpenLinkNewTab: 'カーソルがリンク上にあるとき新しいタブで開く',
    actionFlashJump: '画面ラベルジャンプ (Hint Mode)',
    descFlashJump: '表示中の段落やフローティング要素にラベルを表示し直接移動（/ で検索へ切替）',
    actionFlashSearch: 'Flash 検索ジャンプ (flash.nvim)',
    descFlashSearch: '文字を入力して画面内のテキストを絞り込み、衝突しないラベルで移動',
    statusLinkBadge: 'リンク',
    statusMenuLightSleep: '浅いスリープ',
    statusMenuWakeCursor: 'カーソルを復帰',
    statusMenuDeepSleep: '深いスリープ',
    statusMenuAdvancedBar: '拡張ステータスバー',
    statusMenuHideBar: 'ステータスバーを隠す',
    statusMenuExcludeSite: 'このサイトで無効化',
    statusMenuRestoreSite: 'このサイトで復元',
    statusMenuOpenOptions: '詳細設定を開く',
    noticeLightSleep: '💤 浅いスリープに入りました (j で復帰)',
    noticeSiteExcluded: '🚫 このサイトを除外リストに追加しました',
    noticeStatusBarHidden: '🙈 ステータスバーを非表示（拡張機能または設定から再表示）',

    recordKeyBtn: 'キー割り当て',
    recordingKeyPrompt: 'キーを押してください...',
    clearKeyBtn: '無効化',
    resetKeybindingsBtn: '↺ キー設定を初期化',
    keyConflictWarning: 'このキーは既に他の操作に割り当てられています！',
    keyDisabledText: '無効',
    toastKeybindingsReset: '✓ キー設定を初期値に戻しました',
    openKeybindingsSettingsBtn: 'キー設定と衝突管理',

    // 版本與更新 (Updater)
    versionLabel: 'バージョン',
    checkUpdateBtn: '更新を確認',
    checkingUpdate: '確認中...',
    upToDate: '最新版です',
    updateAvailable: '新バージョンあり',
    downloadUpdateBtn: '⬇️ 最新版をダウンロード',
    reloadExtensionBtn: '🔄 拡張機能を再読み込み',
    updateCheckFailed: '更新情報の取得に失敗しました',
    updateTipSideload: 'ZIPを展開して既存フォルダに上書き後、「拡張機能を再読み込み」をクリックしてください。',

    // AI アシスタント & BYOK
    tabAiAssistantTitle: '✨ AI チューニング',
    aiByokSectionTitle: 'BYOK 接続とキー保管庫',
    aiByokSectionDesc: '独自の API キーで物理・視覚設定を対話的に調整できます',
    aiPrivacyNotice: 'API キーはこのブラウザ内に暗号化保存され、クラウド同期や JSON 書き出しには含まれません。',
    aiProviderLabel: 'AI プロバイダー',
    aiModelLabel: 'モデル名 (Model)',
    aiModelPlaceholder: 'API キー入力後にモデルを取得、または直接入力',
    aiFetchModelsBtn: '🔄 モデル取得',
    aiFetchingModels: '利用可能なモデルを取得中...',
    aiModelsLoaded: '✓ {count} 件のモデルを取得しました。使用するモデルを選択してください',
    aiModelsSelectPlaceholder: '— 取得済み {count} 件から選択 —',
    aiModelsEmpty: 'モデル一覧が空です。モデル ID を手動で入力してください',
    aiErrModelMissing: 'モデル名が未設定です。先にモデルを取得・選択してください。',
    aiBaseUrlLabel: 'カスタム Base URL',
    aiBaseUrlPlaceholder: '例: http://localhost:11434/v1',
    aiApiKeyLabel: 'API キー（空欄のままなら保存済みキーを維持）',
    aiApiKeyPlaceholder: '新しい API キーを入力して保存・上書き',
    aiApiKeyOptionalPlaceholder: '任意（Ollama などのローカル環境は空欄可）',
    aiEncryptionModeLabel: 'ローカル暗号化モード',
    aiEncryptionTransparent: 'ローカル透過暗号化（パスフレーズ入力不要）',
    aiEncryptionPassphrase: 'パスフレーズ暗号化（ブラウザ再起動ごとに解除）',
    aiPassphraseLabel: 'パスフレーズ',
    aiPassphrasePlaceholder: 'パスフレーズを設定または入力',
    aiUnlockBannerText: 'キー保管庫はロックされています。AI 対話を使うにはパスフレーズを入力してください：',
    aiUnlockBtn: '🔓 ロック解除',
    aiLockBtn: '🔒 ロック',
    aiSaveByokBtn: '💾 設定とキーを保存',
    aiTestConnBtn: '⚡ 接続テスト',
    aiClearKeyBtn: '🗑️ キーを削除',
    aiClearKeyConfirmTitle: '保存済み API キーの削除',
    aiClearKeyConfirmMsg: '現在のプロバイダー用に暗号化保存された API キーを削除しますか？',
    aiStatusNotConfigured: 'キー未設定',
    aiStatusSavedTransparent: 'ローカル暗号化済み',
    aiStatusSavedPassphraseUnlocked: '解除済み（パスフレーズ）',
    aiStatusLocked: 'ロック中',
    aiStatusOptionalNoKey: 'キー任意',
    aiMsgByokSaved: '✓ 接続設定と暗号化キーを保存しました',
    aiMsgTestingConn: '接続をテスト中...',
    aiMsgConnOk: '✓ 接続成功！モデルは正常に応答しました',
    aiMsgConnFail: '✗ 接続失敗：',
    aiMsgKeyCleared: '✓ このプロバイダーのキーを削除しました',
    aiMsgUnlocked: '✓ キー保管庫を解除しました',
    aiMsgUnlockFailed: '✗ パスフレーズが正しくありません',
    aiMsgLocked: '🔒 キー保管庫をロックしました',
    aiMsgPassphraseRequired: 'パスフレーズ暗号化を有効にするにはパスフレーズを入力してください',
    aiMsgUnlockBeforeSwitch: '透過暗号化へ戻す前に、まず保管庫をロック解除してください',
    aiChatSectionTitle: '対話型 AI チューニング',
    aiChatSectionDesc: '好みの操作感や残像スタイルを自然な言葉で伝えると、プレビュー可能な設定パッチを提案します',
    aiChatWelcome: 'こんにちは！「もっとキビキビ低遅延にしたい」「夜間の読書向けに優しい呼吸アニメーションにしたい」「ゼリーのような弾力で短めの残像にしたい」など、お好みの操作感を教えてください。',
    aiChatInputPlaceholder: '希望のカーソル操作感や微調整内容を入力（Enterで送信、Shift+Enterで改行）...',
    aiSendBtn: '送信',
    aiCancelBtn: '停止',
    aiUndoBtn: '↩ 元に戻す',
    aiClearChatBtn: '履歴をクリア',
    aiApplyPatchBtn: '変更を適用',
    aiAppliedPatchBtn: '✓ 適用済み',
    aiDiffHeader: '提案されたパラメーター変更',
    aiDiffNoChanges: '現在の設定がすでに希望に沿っているため、数値変更はありません。',
    aiThinkingText: '物理・視覚パラメーターを計算中...',
    aiToastApplied: '✓ AI 提案を適用しサンドボックスに反映しました',
    aiToastUndone: '↩ 直前の設定スナップショットに戻しました',
    aiErrVaultLocked: 'キー保管庫がロックされています。上でパスフレーズを入力して解除してください。',
    aiErrApiKeyMissing: 'このプロバイダーの API キーが未設定です。上で入力・保存してください。',
    aiErrRequestFailed: 'リクエスト失敗：',
    aiChipSnappy: '反応が速く低遅延でキビキビした操作感にしたい',
    aiChipCalm: '目に優しい穏やかな読書向けと落ち着いた呼吸エフェクトにしたい',
    aiChipBouncy: 'ゼリーのような弾力があり、長すぎない滑らかな残像にしたい',
    aiChipMinimal: '余計な残像やチャージ効果をオフにしてシンプルな集中モードにしたい',

    // プリセットと自動フォルダバックアップ
    aiPresetsSectionTitle: 'プリセットと自動フォルダバックアップ',
    aiPresetsSectionDesc: '差分圧縮で Chrome 同期に保存し、ローカル／クラウド同期フォルダへの自動保存も設定できます',
    aiPresetSavePlaceholder: 'プリセット名を入力（例：深夜読書モード）',
    aiPresetSaveBtn: '💾 現在設定を保存',
    aiPresetEmpty: 'プリセットはまだありません。上で保存するか、AI に名前を付けて保存するよう頼んでください。',
    aiPresetApplyBtn: '適用',
    aiPresetDeleteBtn: '削除',
    aiPresetDeleteConfirmTitle: 'プリセットの削除',
    aiPresetDeleteConfirmMsg: 'プリセット「{name}」を削除しますか？',
    aiPresetCountBadge: '{count} 件',
    aiPresetSavedToast: '✓ プリセットを保存・同期しました',
    aiPresetLoadedToast: '✓ プリセットを適用しました：{name}',
    aiPresetDeletedToast: '✓ プリセットを削除しました',
    aiPresetQuotaErr: '保存できません：プリセット上限または Chrome 同期容量の上限に達しました',
    aiFolderTitle: '自動バックアップフォルダ（JSON 管理不要）',
    aiFolderHint: 'OneDrive・Google Drive・iCloud 同期フォルダ等を選ぶと、変更時に muzen-cursor-backup.json を自動更新します（API キー除外）。',
    aiFolderStatusUnsupported: 'フォルダ API 非対応',
    aiFolderStatusUnbound: '未設定',
    aiFolderStatusActive: '自動同期中：{name}',
    aiFolderStatusNeedsAuth: '再許可が必要：{name}',
    aiFolderBindBtn: '📁 フォルダを選択',
    aiFolderReauthBtn: '🔓 自動バックアップを再開',
    aiFolderSyncNowBtn: '🔄 今すぐ同期',
    aiFolderRestoreBtn: '📥 フォルダから復元',
    aiFolderUnbindBtn: '解除',
    aiFolderRestoreConfirmTitle: 'バックアップフォルダから復元',
    aiFolderRestoreConfirmMsg: 'muzen-cursor-backup.json を読み込み、現在の設定とプリセットを上書きしますか？',
    aiFolderMsgSynced: '✓ muzen-cursor-backup.json に保存しました',
    aiFolderMsgRestored: '✓ フォルダから設定とプリセットを復元しました',
    aiFolderMsgUnbound: 'フォルダ連携を解除しました（既存ファイルは残ります）',
    aiFolderMsgFailed: 'フォルダ操作に失敗しました：',
    aiActionSavePresetBtn: '💾 プリセット保存：{name}',
    aiActionApplyAndSavePresetBtn: '💾 適用して保存：{name}',
    aiActionLoadPresetBtn: '📂 プリセット読込：{name}',
    aiActionLoadAndTunePresetBtn: '📂 「{name}」読込＋微調整',
    aiActionDeletePresetBtn: '🗑️ プリセット削除：{name}',
    aiActionDoneBtn: '✓ 完了',
    rearviewTitle: '直前の位置',
    rearviewStatusPinnedResize: '固定中（下端をドラッグして高さ調整）',
    rearviewStatusPinned: '固定中',
    rearviewStatusPaused: '一時停止',
    rearviewPinTitle: '固定 / 解除 (p)',
    rearviewPinBtn: '📌 固定 (p)',
    rearviewUnpinBtn: '📌 解除 (p)',
    rearviewCloseTitle: '閉じる (Esc)',
    rearviewResizeTitle: 'ドラッグで高さ調整（ダブルクリックでリセット）',
    rearviewJumpBackTitle: 'クリックして直前の位置へ戻る'
  }
};

/**
 * 依據瀏覽器環境自動偵測預設語言
 */
export function detectDefaultLocale(): Locale {
  if (typeof navigator !== 'undefined' && navigator.language) {
    const lang = navigator.language.toLowerCase();
    if (lang.startsWith('ja')) return 'ja';
    if (lang.startsWith('en')) return 'en';
    if (lang.startsWith('zh')) return 'zh-TW';
  }
  return 'zh-TW';
}
