# Changelog / 更新日誌

All notable changes to this project will be documented in this file.  
本專案所有顯著變更皆會記錄於本檔案中。

---

## [v0.2.4] - 2026-12-24

### 繁體中文 (Traditional Chinese)
#### ✨ 新增功能與體驗優化 (Features & Improvements)
- **行首首個非空白字元跳轉 (`^` / `lineFirstNonBlank`)**：
  - 新增 `^` 快捷鍵跳轉至當前行首個非空白字元，並同步更新 Popup 快捷鍵指引、進階設定按鍵清單、多國語系及 README（中／英／日）。
  - 新增 `tests/navigation/line-first-non-blank.html` 測試夾具與自動化驗證案例。
- **程式碼容器水平捲動追隨 (Horizontal Scroll Following)**：
  - 支援在可水平捲動的程式碼區塊容器中進行游標水平移動時自動平滑捲動追隨（`scrollFollower` 與 `smoothScroller`）。
- **智慧感應主題局部反色偵測 (Local Inverted Block Theme Adaptation)**：
  - 擴展 `parseCssColor` 支援 CSS Color 4 空白分隔語法，並新增 `compositeRgbaLayers` 與 `getElementEffectiveBg` 處理半透明背景層疊混合。
  - 自動偵測局部反色區塊（例如淺色網頁中的深色程式碼區塊），動態生成高對比 `localDynamicPalette` 並於 `CursorController` 依元素快取結果，套用至游標而不影響全域狀態列。
- **翻頁回溯後照鏡 (Rearview Mirror) 主題適應與全寬顯示**：
  - 調整後照鏡 HUD 隨當前主題動態配色，並擴展至整個可視視窗寬度。

#### 🐛 錯誤修復與重構 (Bug Fixes & Refactoring)
- **智慧主題白底白字對比修復**：修正智慧自適應主題在特定淺色背景下的白底白字對比問題。
- **主題切換即時同步修復**：修正從智慧主題切換回手動主題時，游標與後照鏡未即時同步更新的問題。
- **Popup 動態特效預覽優化**：
  - 放緩動態充能（Kinetic Charge）預覽動畫，呈現漸層變色與白熱超頻效果。
  - 後照鏡預覽改為垂直翻頁動畫搭配頂部 HUD 框架，並即時反映各項位移特效的開關狀態。
- **按鍵合併工具重構**：抽出共用的 `mergeKeybindings` 輔助函式至 `cursorStore.ts`，簡化 `options`、`popup` 與 `content` 的重複邏輯。
- **文件與多語系一致性**：統一切換快捷鍵標籤為分頁休眠相關說明（中／英／日 README 與 `locales.ts`），並修正 Flash Jump 示範 SVG 游標軌跡與目標標籤 `d` 對齊。

---

### English
#### ✨ Features & Improvements
- **First Non-Blank Character Motion (`^` / `lineFirstNonBlank`)**:
  - Added `^` motion to jump to the first non-blank character on the current line, synced across Popup shortcut guide, Options keybindings, i18n locales, and READMEs (zh-TW/en/ja).
  - Added `tests/navigation/line-first-non-blank.html` fixture and automated navigation tests.
- **Horizontal Scroll Following for Scrollable Code Containers**:
  - Added smooth horizontal scroll following when navigating inside horizontally scrollable code containers (`scrollFollower` and `smoothScroller`).
- **Smart Theme Adaptation for Local Inverted Blocks**:
  - Extended `parseCssColor` to support CSS Color 4 whitespace syntax, and added `compositeRgbaLayers` and `getElementEffectiveBg` for alpha-blended background resolution.
  - Detects local inverted blocks (e.g., dark code blocks on light pages) to generate a high-contrast `localDynamicPalette` with per-element caching in `CursorController`, applied to the cursor without affecting the global status bar.
- **Rearview Mirror Theme Adaptation & Full Viewport Width**:
  - Adapted Rearview Mirror HUD styling to match the active theme and expanded its layout to full viewport width.

#### 🐛 Bug Fixes & Refactoring
- **Smart Theme Contrast Fix**: Prevented white-on-white contrast issues in the smart adaptive theme.
- **Live Theme Sync Fix**: Fixed live synchronization when switching from smart theme back to a manual theme.
- **Popup Motion Effects Preview Refinements**:
  - Slowed down kinetic charge preview with gradual color shift and white-hot overdrive.
  - Switched rearview mirror preview to a vertical paging animation with top HUD frame, and accurately reflected disabled toggle states during previews.
- **Shared Keybinding Merge Helper**: Extracted `mergeKeybindings` into `cursorStore.ts` to deduplicate logic across `options`, `popup`, and `content`.
- **Docs & Localization Alignment**: Renamed toggle shortcut label to tab sleep fallback across i18n and READMEs (zh-TW/en/ja), and aligned the Flash Jump demo SVG cursor trajectory with target badge `d`.

---

## [v0.2.3] - 2026-11-19

### 繁體中文 (Traditional Chinese)
#### ✨ 新增功能與體驗優化 (Features & Improvements)
- **AI 智慧調校助手與本地安全保險箱 (AI Tuning Assistant & BYOK Vault)**：
  - 新增設定頁「AI 助手」分頁，支援以對話方式即時分析並推薦游標移動、平滑捲動與 Smear 物理參數。
  - 支援 BYOK（Bring Your Own Key）本地保險箱機制，使用 Web Crypto API (AES-GCM) 於本機端安全加密儲存 API Key。
  - 支援多模型服務供應商（Gemini、OpenAI、Anthropic、DeepSeek、Ollama 等）並支援動態載入供應商模型清單。
  - 內建中立系統提示詞構建器 (Prompt Builder) 與結構化設定變更驗證器 (Patch Validator)，確保參數修改安全可靠。
  - 支援設定檔自動備份 (Folder Backup) 與預設集同步管理 (Presets Sync)。
- **核心架構模組化重構 (Core Architecture Modularization)**：
  - 將龐大的 `CursorController` 拆解重構為專門的子控制器模組（位於 `src/core/controller/`）：
    - `keybindingRouter`：按鍵事件分發、計數前綴與按鍵蓄力機制。
    - `motionEngine`：方向、單字、行首尾、頁面與半頁移動引擎。
    - `mediaController`：圖片/多媒體元素停駐、長圖分段滾動與燈箱控制。
    - `scrollFollower`：黃金比例視窗追隨滾動與停手防抖重新對齊。
    - `jumpHistoryManager`：跳轉點堆疊管理、歷史切換與 Jump Menu。
    - `flashModeController`：Flash Jump 與搜尋跳轉狀態機。
    - `pointerInteraction`：點擊聚焦與互動元素偵測。
    - `cursorGeometry`：游標幾何計算、零尺寸字元修復與閱讀進度統計。
    - `rearviewManager`：照後鏡快照快取與切換通知。
  - `CursorController` 作為 Facade 外觀模式協調器，100% 保留對外公開 API 相容性。
- **平滑捲動引擎修復 (Smooth Scroller Fixes)**：
  - 修復平滑捲動時間戳計算可能發生的下溢問題，避免非預期的反向倒退滾動。
  - 改用 delta `scrollBy` 推進捲動，避免動態 DOM 節點插入時覆蓋瀏覽器原生的捲動定錨 (scroll anchoring) 機制。
- **導航行為與邊界控制優化 (Navigation & Boundary Controls)**：
  - 水平移動邊界限制：水平導航（`h` / `l`）預設停在當前行首與行尾，不再自動跨行換行；於設定頁中新增 `horizontalWrap` 切換開關供自由選擇。
  - 數字計數前綴解析修正：修復接續輸入 `0`（例如 `20l`、`10j`）時誤觸發行首跳轉 (`lineStart`) 的問題。
  - 修復 `jumpBack` 返回跳轉時的切換行為與部分遺漏的 return 邏輯。
  - 妥善處理 `<pre>` / `<code>` 程式碼區塊內尺寸為零的換行符號幾何量測，避免游標錯位至容器起點。
- **Smear 拖尾幾何與預設參數調整 (Smear Trail Refinements)**：
  - 修正對角線移動時四邊形拖尾形狀扭曲的問題，改以平移凸包包絡算法保持平行四邊形完整寬度拖尾。
  - 更新 Smear 預設參數：殘影層數調整為 2、持續時間縮短為 180ms、剛性提升至 0.4、最大拖尾長度限制為 200px，呈現更俐落順暢的流體質感。

---

### English
#### ✨ Features & Improvements
- **AI Tuning Assistant & BYOK Encrypted Vault**:
  - Added an AI Assistant tab in Options to converse with LLMs for real-time cursor, scroll, and physics parameter adjustments.
  - Built-in BYOK (Bring Your Own Key) vault with Web Crypto AES-GCM local client encryption for API keys.
  - Multi-provider support (Gemini, OpenAI, Anthropic, DeepSeek, Ollama, etc.) with dynamic model catalogue fetching.
  - Neutral prompt builder and structured patch validator ensuring safe and verified config updates.
  - Integrated config preset synchronization and automatic folder backup.
- **Core Architecture Modularization**:
  - Deconstructed the monolithic `CursorController` into dedicated submodules under `src/core/controller/`:
    - `keybindingRouter`: Key dispatch, count prefix handling, and charge mechanics.
    - `motionEngine`: Directional, word, line boundary, document, and half-page motions.
    - `mediaController`: Media docking, segmental tall-image scrolling, and lightbox keys.
    - `scrollFollower`: Viewport golden-ratio scroll follower and debounce realignment.
    - `jumpHistoryManager`: Jump point stack, toggle mode, and jump menu HUD.
    - `flashModeController`: Flash Jump and search jump state machine.
    - `pointerInteraction`: Click-to-focus and interactive link detection.
    - `cursorGeometry`: Rect measurement, zero-size rect recovery, and reading stats.
    - `rearviewManager`: Snapshot cache and rearview mirror notification.
  - Maintained `CursorController` as an orchestrator facade with 100% public API compatibility.
- **Smooth Scroller Fixes**:
  - Fixed timestamp underflow causing occasional reverse scrolling glitch.
  - Switched to delta `scrollBy` during smooth scrolling to preserve browser-native scroll anchoring during dynamic DOM insertion.
- **Navigation & Boundary Controls**:
  - Horizontal boundary stop: horizontal motions (`h` / `l`) now stop at line boundaries by default without auto-wrapping; added `horizontalWrap` toggle in Options.
  - Fixed count prefix parsing when typing `0` after digits (e.g. `20l`, `10j`) to prevent accidental line-start jump.
  - Fixed `jumpBack` toggle behavior and restored missing return logic.
  - Resolved zero-size newline rect calculations in `<pre>` / `<code>` code blocks.
- **Smear Trail Refinements**:
  - Replaced comet tapering with congruent translated hull to preserve full-width parallelogram smear trail shapes during diagonal travel.
  - Updated Smear physics defaults: `trailCount` (4 -> 2), `trailDurationMs` (260 -> 180 ms), `smearTrailingStiffness` (0.18 -> 0.4), `smearMaxLength` (200 px).

---

## [v0.2.2] - 2026-11-18

### 繁體中文 (Traditional Chinese)
#### ✨ 新增功能與體驗優化 (Features & Improvements)
- **Smear Cursor 長距離動態拖尾強化 (Dynamic Long-Distance Smear Tail)**：
  - 增強 Smear 物理引擎，加入位移動態判定：短距離移動（<= 80px）維持俐落，長距離跳躍（> 80px）平滑下調拖尾角剛性（最多降低 55%），大幅延長殘影拖曳長度與持續感。
  - 優化 Smear 預設物理參數：`smearTrailingStiffness` 調整為 `0.18`、`smearTrailingExponent` 提升為 `3.0`、`smearDamping` 調整為 `0.68`，營造厚實且連貫的流體變形手感。
  - 提高 Canvas 漸層淡出尾端與中段的不透明度（描邊、底線與填充底色），徹底解決長距離移動時尾端過淡難以察覺的問題。

---

### English
#### ✨ Features & Improvements
- **Dynamic Long-Distance Smear Tail Enhancement**:
  - Enhanced the Smear physics engine with dynamic travel-distance scaling: preserves snappy response for short hops (<= 80px) while smoothly lowering trailing corner stiffness (up to 55%) for long-distance jumps (> 80px) to produce a much more noticeable and elongated smear trail.
  - Refined default Smear physics parameters: `smearTrailingStiffness` set to `0.18`, `smearTrailingExponent` set to `3.0`, and `smearDamping` set to `0.68` for fuller deformation and persistent fluidity.
  - Boosted tail and mid-section gradient opacities across strokes, underlines, and fills in Canvas rendering to prevent long-distance smear trails from dissolving prematurely.

---

## [v0.2.1] - 2026-11-17

### 繁體中文 (Traditional Chinese)
#### ✨ 新增功能與體驗優化 (Features & Improvements)
- **大圖與多媒體停駐導航 (Media Target Navigation)**：
  - 垂直移動導航（`j` / `k`）支援智慧識別大型可視圖片與媒體元素（`<img>`、`<canvas>`、`<video>` 與大型 `<svg>`），跨越圖片時不再直接跳過，自然流暢停駐。
  - 當圖片高度未超過可視視窗時，游標停駐時自動將圖片平滑垂直置中，大幅提升閱讀對齊體驗。
- **超長圖片分段捲動 (Segmental Image Scrolling)**：
  - 遇到高度超過可視視窗的長圖（長截圖、漫畫、架構圖）時，游標停駐於圖片上繼續按 `j` / `k` 或 `d` / `u`，會在圖片內部依步長平滑推進瀏覽，直到圖片底部或頂部進入安全視野後，下一次移動才離開圖片接續文字。
- **透明外框聚焦與狀態列提示**：
  - 游標停駐於媒體元素時自動切換為無遮蔽的透明發光外框，並於狀態列顯示圖片標籤、解析度尺寸與「Enter 放大」操作提示。
- **原生鍵盤驅動圖片燈箱 (Vim-Style Image Lightbox)**：
  - 停駐在圖片上按下 `Enter` 即可開啟 Shadow DOM 圖片檢視燈箱，完全沿用 Vim 操作習慣：
    - `d` / `u`（或 `+` / `-`）：縮放（適應螢幕大小與放大檢視切換）。
    - `h` / `j` / `k` / `l`（或方向鍵）：放大時上下左右平移檢視細節。
    - `Esc`：關閉燈箱並回到原圖片游標位置。
- **Flash Jump 媒體直達支援**：
  - 在 `f`（Hint Mode）無搜尋關鍵字模式下，一併為視口內的大型媒體元素分配跳轉標籤，可直接按鍵跳轉至目標圖片並置中。

---

### English
#### ✨ Features & Improvements
- **Media Target Navigation**:
  - Vertical navigation (`j` / `k`) intelligently identifies visible large images and media elements (`<img>`, `<canvas>`, `<video>`, large `<svg>`), docking smoothly on media instead of skipping them.
  - Automatically vertically centers images that fit within the viewport height upon arrival for optimal reading alignment.
- **Segmental Image Scrolling**:
  - When encountering images taller than the viewport (tall screenshots, comics, architectural diagrams), pressing `j` / `k` or `d` / `u` smoothly scrolls within the image step-by-step before continuing to subsequent text.
- **Transparent Focus Frame & Status Bar Hints**:
  - Switches to a non-obscuring transparent glowing outline when focused on media, with status bar indicators for tag name, dimensions, and Enter zoom hints.
- **Vim-Style Image Lightbox**:
  - Press `Enter` on images to open a keyboard-driven Shadow DOM lightbox without memorizing new shortcuts:
    - `d` / `u` (or `+` / `-`): Zoom between screen-fit and expanded detail.
    - `h` / `j` / `k` / `l` (or arrow keys): Pan smoothly in 4 directions when zoomed.
    - `Esc`: Close lightbox and return to the image cursor.
- **Flash Jump Media Support**:
  - In `f` (Hint Mode), viewport-visible large media elements are assigned quick-jump hint labels for direct landing and auto-centering.

---

## [v0.2.0] - 2026-11-16

### 繁體中文 (Traditional Chinese)
#### ✨ 新增功能與體驗優化 (Features & Improvements)
- **全域標籤直達 (`f` / Hint Mode)**：
  - 掃描視口內所有可見段落、標題、清單與各類浮動視窗／側欄文字，直接分配高對比單／雙碼跳轉標籤，免切換輸入法即可一鍵跨區直達。
  - 支援在 Hint 模式中按下 `/` 即時切換為搜尋過濾模式。
- **Flash 搜尋跳轉 (`s` / `flash.nvim` 風格)**：
  - 按下 `s` 後輸入關鍵字即可即時過濾視口內所有相符文字並高亮匹配處，自動避開候選字詞的下一個可能字元分配無衝突標籤，支援 `Enter` 跳轉首項與 `Backspace` 退回修改。
  - 跳轉前自動寫入 `jumpHistory`（可用 `''` / `` `` `` 返回原位），跳轉後自動更新 `activeScopeElement` 至目標所屬容器。
- **Shadow DOM 標籤覆蓋層 (`VimFlashOverlay`)**：
  - 於宿主 Shadow DOM 內獨立渲染跳轉標籤、搜尋底色高亮與右上角模式提示膠囊，完整跟隨當前主題調色盤。
- **快捷鍵文件、Popup 與進階設定同步補齊**：
  - 於進階設定（Options）的按鍵清單補上 `flashJump` (`f`) 與 `flashSearch` (`s`)。
  - 更新 Popup 快捷鍵指引與 [README.md](README.md)，補齊 `f`、`s`、`''` / `` `` ``、`Enter` / `Ctrl+Enter`、`V`、`1–9` 次數前綴與 `Esc Esc` 說明，並支援 Popup 動態同步自訂按鍵。

---

### English
#### ✨ Features & Improvements
- **Global Visual Hint Jump (`f` / Hint Mode)**:
  - Scans all visible paragraphs, headings, lists, and floating widgets/sidebars in the viewport to assign high-contrast labels for instant cross-region jumping without switching input methods.
  - Press `/` inside Hint Mode to switch directly into search filtering.
- **Flash Search Jump (`s` / `flash.nvim`-style)**:
  - Type characters to filter all matching text in the viewport with live highlights and conflict-free jump labels (avoiding next-character collisions), supporting `Enter` to jump to the first match and `Backspace` to edit the query.
  - Records jump history (`''` / `` `` `` to return) and automatically updates `activeScopeElement` to the target container.
- **Shadow DOM Flash Overlay (`VimFlashOverlay`)**:
  - Renders theme-aware jump badges, match highlights, and a top-right mode banner inside the host Shadow DOM.
- **Keybinding Docs, Popup & Options Sync**:
  - Added `flashJump` (`f`) and `flashSearch` (`s`) to Options keybinding customization.
  - Updated Popup shortcut guide and [README.md](README.md) with `f`, `s`, `''` / `` `` ``, `Enter` / `Ctrl+Enter`, `V`, numeric count prefixes, and `Esc Esc`, with live custom keybinding sync in Popup.

---

## [v0.1.15] - 2026-11-16

### 繁體中文 (Traditional Chinese)
#### ✨ 新增功能與體驗優化 (Features & Improvements)
- **全新液態拖尾物理引擎 (Liquid Smear Cursor Physics)**：
  - 實作四角獨立彈簧阻尼運動演算法，依移動向量自動區分前導角與拖尾角，並以指數曲線平滑過渡剛性。
  - 導入凸包防交叉計算與彗星漸層透明度淡出渲染（尾端淡出、頭部飽和），呈現自然流暢的液態拉扯手感。
  - 視窗捲動時自動靜默貼齊抑制拉尾，並於靜止收斂後無縫恢復游標經典呼吸/閃爍動畫。
- **殘影模式獨立與多樣化特效 (Standalone Trail Modes)**：
  - 將殘影從位移特效複選中獨立為專屬單選區塊，預設啟用「液態拖尾」。
  - 新增三種全新 Canvas 殘影模式：
    - **雷射軌跡 (Laser Beam)**：游標瞬間到位並於起終點射出發光能量光束。
    - **星塵粒子 (Sparkle Dust)**：沿移動路徑灑落帶微幅重力漂浮的發光像素粒子。
    - **速度線 (Speed Ribbon)**：追蹤游標上下緣近期節點，勾勒俐落收斂的雙線軌跡。
- **Popup 動態說明列與迷你即時示範軌道 (Interactive Popup Guides)**：
  - 為「位移特效」、「殘影模式」、「靜態脈動」三組控制項新增懸停動態說明列，並鎖定固定高度消除版面抖動。
  - 嵌入即時 Canvas 動態示範軌道，滑鼠懸停或點選任一選項時立即左右跳動示範真實視覺效果。
- **進階設定頁面強化 (Advanced Settings Enhancements)**：
  - 頁籤更名為「☄️ 殘影與動能」，統一正體中文名詞為「液態拖尾」。
  - 獨立暴露液態拖尾剛性、指數曲率、阻尼以及 Canvas 殘影時長、密度等微調參數。
  - 沙盒快速控制條新增「殘影模式」切換器，支援即時測試與同步儲存。

---

### English
#### ✨ Features & Improvements
- **Liquid Smear Cursor Physics**:
  - Implemented 4-corner independent spring-damper physics that dynamically differentiates leading and trailing corners with exponential stiffness falloff.
  - Added convex hull triangulation safety and comet gradient fading (opaque head to translucent tail) for fluid cursor deformation.
  - Quietly snaps on viewport scrolling without visual artifacts and seamlessly resumes idle pulse/blink animations upon convergence.
- **Standalone Trail Modes & New Visual Effects**:
  - Separated trails into a dedicated single-select group with "Liquid Smear" enabled by default.
  - Introduced 3 new Canvas-rendered trail styles:
    - **Laser Beam**: Snaps instantly while firing a vibrant, fading laser beam along the path.
    - **Sparkle Dust**: Emits floating, glowing pixel particles along movement trajectories.
    - **Speed Ribbon**: Traces clean, dual converging speed lines along the top and bottom cursor edges.
- **Interactive Popup Hints & Real-Time Preview Strips**:
  - Added fixed-height hover hint bars across all effect sections to prevent UI layout shifts.
  - Embedded real-time Canvas preview strips that actively demonstrate motion, trail, and pulse effects on hover and selection.
- **Advanced Options Enhancements**:
  - Renamed the effects tab to "☄️ Trails & Kinetic" with standardized Traditional Chinese terminology.
  - Exposed fine-tuning parameters for Liquid Smear and Canvas trail durations/densities.
  - Added a Trail Mode switcher directly to the sandbox preview toolbar with automatic sync.

---

## [v0.1.14] - 2026-11-09

### 繁體中文 (Traditional Chinese)
#### ✨ 新增功能與體驗優化 (Features & Improvements)
- **Top Layer 原生頂層支援 (Native Popover Top Layer Upgrade)**：
  - 宿主容器升級採用現代原生 HTML Popover API (`popover="manual"`)，使游標及狀態列直接躍升進入瀏覽器的真實 Top Layer（頂層），徹底跳脫宿主網頁複雜的 CSS 堆疊上下文（Stacking Context Trap）與層級限制。
  - 清理瀏覽器預設的 Popover 樣式，並於 DOM 掛載完成後正確啟動 `showPopover()`，銷毀時安全執行 `hidePopover()`。
  - 保留 32 位元整數最大值 `zIndex = '2147483647'` 作為舊版瀏覽器相容性之平滑降級 Fallback。
- **純數學連續智慧感應色彩演算法 (Pure Mathematical Generative Theme Model)**：
  - 徹底移除原本人工寫死的 70 多行 hardcoded 色相區間判斷（如 `if (h >= 190 && h < 265)`）與固定色彩。
  - 引入基於色彩空間幾何與連續平滑函數的生成式演算法：
    - **色相 (Hue)**：以色輪 $180^\circ$ 對稱互補角演算有彩色，黑白灰無彩色自適應為極光湛藍（$205^\circ$）。
    - **選取色相 (Visual Hue)**：沿色輪和諧鄰近角自動偏轉 $+38^\circ$。
    - **飽和度 (Saturation)**：採用負反饋聚焦公式，背景越灰暗素淨游標越鮮豔明亮。
    - **明度 (Lightness)**：平滑對比推開函數自適應深淺色背景，全面符合 WCAG 2.1 高對比度標準。
  - 100% 完整保留原本 14 套經典主題，未啟用智慧感應或手動指定主題時維持既有美學。

---

### English
#### ✨ Features & Improvements
- **Native Popover Top Layer Upgrade**:
  - Upgraded the host container to use the modern native HTML Popover API (`popover="manual"`), promoting the cursor and HUD overlays into the browser's true Top Layer to completely escape arbitrary stacking context traps and z-index wars on complex host webpages.
  - Reset default user-agent popover styles (margin, padding, border, background), properly invoking `showPopover()` upon DOM mounting and safely calling `hidePopover()` upon destruction.
  - Retained `zIndex = '2147483647'` as a graceful fallback for legacy browsers.
- **Pure Mathematical Generative Smart Theme Algorithm**:
  - Completely replaced hardcoded hue interval branches (e.g. `if (h >= 190 && h < 265)`) and static palette values with a procedural, mathematical color generation model.
  - Derived colors via continuous cylindrical color space geometry:
    - **Hue**: $180^\circ$ symmetric complementary rotation for chromatic backgrounds, and adaptive aurora azure ($205^\circ$) for achromatic/grayscale backgrounds.
    - **Visual Hue**: $+38^\circ$ harmonic analogous offset for visual selection mode.
    - **Saturation**: Negative-feedback visual focus formula where neutral backgrounds produce vivid, punchy accents.
    - **Lightness**: Smooth hyperbolic contrast divergence function guaranteeing WCAG 2.1 high contrast on both dark and light pages.
  - 100% preserved all 14 built-in classic themes when manual theme mode is selected.

---

## [v0.1.13] - 2026-11-04

### 繁體中文 (Traditional Chinese)
#### ✨ 新增功能與體驗優化 (Features & Improvements)
- **游標連結與互動元素啟動 (Link & Interactive Element Activation)**：
  - **Enter / Ctrl+Enter 跳轉**：支援在游標位於超連結或互動元素上時，按 `Enter` 於當前分頁開啟，或按 `Ctrl+Enter` (`Cmd+Enter`) 於背景新分頁開啟。
  - **多元互動元素支援**：除標準 `<a>` 標籤外，擴展支援按鈕 (`button`)、折疊清單 (`summary`) 以及具備 ARIA 角色 (`role="button"`, `role="link"`) 之互動元件點擊。
  - **狀態列提示徽章**：當游標懸停於可點擊元件時，狀態列即時顯示提示徽章。
  - **設定頁面開放自訂**：於 Options 設定中心提供按鍵綁定設定，並完整支援繁體中文、英文與日文。

#### 🐛 核心修復與流暢度優化 (Bug Fixes & Refinements)
- **動態饋給與延遲版面偏移重新對齊 (Dynamic Feed Layout Shift Realignment)**：
  - 引入導航後防抖重新對齊（Debounce Realignment）與死區補償機制，有效解決在 Facebook 等動態加載串流頁面中，因非同步內容注入導致游標脫位或偏移的問題。
- **文章主體常態導航流放行 (In-Flow Navigation Ingestion)**：
  - 放行位於 `<main>` 或 `<article>` 內容主體內的常態文流導航元件（`<nav>` 及 `role="navigation"`），同時保持對浮動 (`float`)、固定 (`fixed`) 與黏貼 (`sticky`) 離流元件的隔離防護。
- **日誌模組封裝與生產環境精簡 (Logger Encapsulation & Clean Build)**：
  - 建立專屬 Logger 工具模組並提供 Debug 模式開關，大幅清理主控台雜訊。
  - Vite 建置設定加入生產環境自動移除 `console.log` 與 `debugger`，降低打包體積並增進執行效能。

---

### English
#### ✨ Features & Improvements
- **Link & Interactive Element Activation**:
  - **Enter / Ctrl+Enter Navigation**: Press `Enter` to open links in the current tab, or `Ctrl+Enter` (`Cmd+Enter`) to open in a background new tab.
  - **Broad Interactive Element Support**: Beyond standard `<a>` anchors, extended support to clickable elements including `<button>`, `<summary>`, and ARIA roles (`role="button"`, `role="link"`).
  - **Status Bar Indicator Badge**: Displays a visual badge on the status bar whenever the cursor is over an interactive element.
  - **Customizable Keybindings**: Fully exposed in the Options page with i18n support across Traditional Chinese, English, and Japanese.

#### 🐛 Bug Fixes & Refinements
- **Dynamic Feed Layout Shift Realignment**:
  - Introduced post-navigation debounce realignment and deadzone compensation to prevent cursor drifting or misplacement caused by asynchronous dynamic content prepending on infinite-feed platforms like Facebook.
- **In-Flow Navigation Elements Ingestion**:
  - Permitted in-flow navigation blocks (`<nav>` and `role="navigation"`) residing within main content (`<main>`, `<article>`), while maintaining isolation guards for floating, fixed, and sticky out-of-flow widgets.
- **Logger Encapsulation & Production Build Optimization**:
  - Encapsulated console logging into a dedicated logger module with debug toggling to eliminate console clutter.
  - Automatically drop `console.log` and `debugger` statements in production builds via Vite configuration for optimized performance.

---

## [v0.1.12] - 2026-11-03

### 繁體中文 (Traditional Chinese)
#### 🐛 核心修復與大跨距導航優化 (Bug Fixes & Large Block Navigation)
- **跨越大型圖表與區塊之向上導航與滾動修復 (Navigation & Scrolling across Large Blocks/Mermaid)**：
  - **修復長網頁滾動離屏誤殺**：修正 `isOffScreenOrZeroSize` 幾何判斷邏輯，移除垂直坐標 `rect.bottom < -1000px` 的過度過濾規則。頁面向下滾動時，上方大量正常正文與標題絕不因大跨距負坐標被 TreeWalker 誤判為離屏垃圾文字，徹底解決在 GitHub 等頁面向上跨越大型 Mermaid 流程圖或長區塊時卡住無法移動的問題。
  - **滾動動畫中途防熄火保護 (Prevent Early Visibility Drop during Smooth Scroll)**：引入平滑滾動生命週期感知（`isSmoothScrolling`），修復大跨距向上平滑滾動途中因新目標尚未就位而被 `isScrollUpdate` 提前將游標熄滅為不可見（`visible: false`）的問題，確保平滑滾動與連續按鍵能穩健推進至目標行。

---

### English
#### 🐛 Bug Fixes & Large Block Navigation
- **Navigation & Scrolling across Large Blocks / Mermaid Diagrams**:
  - **Fix False Off-Screen Pruning on Long Pages**: Corrected the `isOffScreenOrZeroSize` geometric filtering by removing the vertical `rect.bottom < -1000px` heuristic. Normal headings and paragraphs above the viewport on scrolled pages are no longer falsely discarded by the TreeWalker as off-screen text, fully resolving navigation lockups when traversing upward across large Mermaid diagrams or tall media containers on GitHub and other documentation sites.
  - **Prevent Early Visibility Drop during Smooth Scroll**: Introduced smooth scroll lifecycle tracking (`isSmoothScrolling`) to prevent `isScrollUpdate` from prematurely dropping cursor visibility to `false` while an upward scroll animation is still in flight, ensuring uninterrupted navigation across large vertical distances.

---

## [v0.1.11] - 2026-10-27

### 繁體中文 (Traditional Chinese)
#### 🐛 核心修復與導航對齊 (Bug Fixes & Navigation Alignment)
- **半頁跳轉 (`u` / `d`) 作用域與邊界防護對齊**：
  - **閱讀作用域隔離 (Scope Containment)**：將 `u` (向上半頁) 與 `d` (向下半頁) 的推進搜尋範圍對齊至當前有效作用域（`getEffectiveRoot()`），並納入與單行移動 (`j` / `k`) 相同的離流元件防護機制（`isOutOfNormalFlowWidget`），徹底解決游標在側邊欄、卡片或獨立容器跳轉時隨意外溢或超出框架的問題。
  - **根絕瞬移至左上角 (Eliminate Corner Snap)**：移除原先在頂部或邊界找不到足夠行數時強制觸發全頁級 `jumpToDocumentStart()` / `jumpToDocumentEnd()` 的機制，改為平穩原地停留並觸發邊界感知提示，杜絕游標與滾動突然被強制吸回頁面最左上角的問題。
  - **作用域鎖定維護 (Active Scope Synchronization)**：跳轉後主動同步更新作用域（`updateActiveScope`），確保後續導航操作持續精準錨定在同一閱讀容器內。

---

### English
#### 🐛 Bug Fixes & Navigation Alignment
- **Half-Page Navigation (`u` / `d`) Scope & Boundary Alignment**:
  - **Scope Containment**: Aligned half-page jump searches (`u` / `d`) with the active effective scope (`getEffectiveRoot()`) and integrated out-of-flow widget guards (`isOutOfNormalFlowWidget`), preventing the cursor from unexpectedly escaping containers or overflowing sidebars and card panels.
  - **Eliminate Corner Snapping**: Replaced the previous fallback behavior that abruptly invoked full-page `jumpToDocumentStart()` / `jumpToDocumentEnd()` at boundaries. The cursor now smoothly remains in place with boundary notifications, completely eliminating erratic jumps back to the top-left corner.
  - **Active Scope Synchronization**: Added `updateActiveScope` synchronization upon target acquisition to keep subsequent navigation precisely anchored within the target reading container.

---

## [v0.1.10] - 2026-10-20

### 繁體中文 (Traditional Chinese)
#### ✨ 新增功能與體驗優化 (Features & Improvements)
- **邊界與浮動元件觸底狀態列提示 (Boundary & Float Widget Toast Notices)**：
  - **頁面全文觸底反饋**：向下移動抵達頁面全文末端無法再前進時，狀態列優雅彈出「已閱卷終 · 抵達底界」提示，清晰感知閱讀進度。
  - **浮動元件／側欄掛件邊界感知**：當游標處於脫離常態文流之獨立掛件（如維基百科年表、側欄卡片、浮動 Info box）且已抵達底部邊界時，跳出「浮動元件已至邊界」提示，避免使用者因邊界封印機制而產生迷失感。
  - **高頻防抖節流機制 (Notice Throttling)**：內建 1.5 秒節流門檻，使用者長按 `j` 連發或極速連擊時不產生視覺干擾與閃爍。
  - **完整多國語系支援**：同步支援繁體中文 (`zh-TW`)、英文 (`en`) 與日文 (`ja`)。

---

### English
#### ✨ Features & Improvements
- **Boundary & Float Widget Toast Notifications**:
  - **End of Passage Feedback**: Displays an elegant status bar notice ("Reached the end of passage") when reaching the bottom of the readable page, providing clear awareness of reading progress.
  - **Floating Widget Boundary Awareness**: Displays "Reached boundary of widget" when reaching the bottom of out-of-flow widgets (e.g., sidebars, floating info boxes, infobox tables) where navigation is strictly contained.
  - **High-Frequency Throttle Protection**: Includes a 1.5-second debounce/throttle cooldown to eliminate notification jitter during key repeat.
  - **Full Trilingual Localization**: Fully translated and synced across Traditional Chinese (`zh-TW`), English (`en`), and Japanese (`ja`).

---

## [v0.1.9] - 2026-10-19

### 繁體中文 (Traditional Chinese)
#### 🚀 核心導航與滾動機制優化 (Navigation & Scrolling Improvements)
- **智慧容器與常態文流穿透 (Conditional In-flow Scope Escape)**：
  - 重構閱讀區域與滾動容器判定邏輯，以 W3C CSSOM 標準規範（`scrollHeight > clientHeight`）取代過往魔術數字門檻，大幅提升動態容器判斷準確性。
  - 支援常態文流（In-flow）元素（如嵌入式小工具、留言串）跨容器平順導航穿透，無縫延續閱讀流。
  - 對離流元件（Out-of-flow，如側邊欄、`fixed`/`sticky` 元素）維持嚴格的作用域隔離保護，徹底根除游標陷入死循環或被側邊資訊盒截胡問題。
- **瞬時幀同步與極速長按防震 (Instant Frame Sync for Key Repeat)**：
  - 針對長按（如長按 `j` 鍵重複連發）實作即時幀同步機制，顯著降低滾動延遲感。
  - 向下導航期間實施單向滾動跟隨保護，杜絕視窗逆向回彈跳躍。
  - 徹底解耦滾動事件與水平欄位記憶（`preferredX`），消除垂直跨行時的微幅水平抖動。
  - 移除導航跳躍限制（`maxDownwardJump` / `maxJump`），確保巨幅元素與跨段落跳躍流暢不中斷。
- **無障礙隱藏節點過濾標準化**：
  - 引入 `A11Y_HIDDEN_SELECTORS` 與 `isOffScreenOrZeroSize`，全面過濾螢幕報讀專用的不可見 DOM 節點，避免游標停滯於空白或隱藏內容。

#### 🧪 測試套件強化 (Test Suite Refinements)
- **Facebook 巨幅動態牆實戰基準**：
  - 擴充 `facebook-feed` 測試夾具，納入 720px 高度巨幅媒體橫幅、即時留言虛擬串流與長按幀同步壓力測試。
  - 確保高頻導航達到零反向拉回、零吸頂跳躍與完美穿透。
- 清理冗餘的單次除錯腳本與暫存測試檔案，精簡測試套件架構。

#### 🤖 CI / CD 自動化釋出 (Release Automation)
- **歷史 Release 更新日誌批次同步**：
  - 新增 `sync-all-releases.mjs` 工具腳本與 `sync-releases.yml` GitHub Actions 工作流程，支援將 `CHANGELOG.md` 雙語更新日誌自動同步至 GitHub Releases。

---

### English
#### 🚀 Navigation & Scrolling Improvements
- **Smart Container Detection & Conditional In-flow Scope Escape**:
  - Replaced arbitrary magic number heuristics with standard W3C CSSOM compliance (`scrollHeight > clientHeight`) for reading scope and scroll container detection.
  - Implemented conditional flow escape allowing in-flow elements (embedded widgets, comment sections) to transition across boundaries naturally.
  - Maintained strict isolation for out-of-flow elements (fixed/sticky sidebars, floating widgets) to prevent cursor trapping or infinite loops.
- **Instant Frame Sync & Anti-Bounce for Key Repeat**:
  - Introduced instant frame synchronization during key repeat (e.g. holding down `j`), eliminating motion lag.
  - Enforced unidirectional scroll tracking during downward navigation to eliminate reverse bounce.
  - Decoupled scroll events from horizontal column memory (`preferredX`), eliminating horizontal micro-jitter.
  - Removed restrictive jump caps (`maxDownwardJump` / `maxJump`) for seamless transitions across massive media blocks.
- **Standardized Accessibility Element Filtering**:
  - Integrated `A11Y_HIDDEN_SELECTORS` and `isOffScreenOrZeroSize` to cleanly bypass screen-reader-only and zero-sized hidden DOM nodes.

#### 🧪 Test Suite Refinements
- **Real-World Facebook Feed Benchmarks**:
  - Upgraded `facebook-feed` fixture with 720px media banners, virtualized comments, and high-frequency key repeat stress tests.
  - Verified 100% pass rate with zero reverse pullbacks, zero ceiling jumps, and robust media penetration.
- Pruned obsolete one-off debug scripts and temporary test fixtures.

#### 🤖 CI / CD & Release Automation
- **Batch Historical Release Changelog Sync**:
  - Added `sync-all-releases.mjs` and `.github/workflows/sync-releases.yml` to automatically synchronize bilingual changelogs across all GitHub Releases.

---

## [v0.1.8] - 2026-10-16

### 繁體中文 (Traditional Chinese)
#### 🚀 新增功能與改進 (Features & Improvements)
- **PDF 檢視器動態縮放與游標自適應**：
  - 支援游標跟隨 PDF 頁面自適應縮放（Zoom In / Out / Fit Width），文字層（TextLayer）與底層 Canvas 保持精準對齊。
  - 優化 PDF 重新渲染時的頁面狀態記憶，縮放後自動維持在當前閱讀頁碼。
- **全新 PDF 自動化測試套件 (`PdfTest`)**：
  - 新增 `tests/pdf/` 測試套件與 `npm run test:pdf` 指令，以 MIT xv6 110 頁經典教材作為實體基準樣本。
  - 支援 Headless 瀏覽器環境下的自動翻頁測試、跨頁 DOM 貫穿驗證與診斷遙測。

#### 🐛 錯誤修復 (Bug Fixes)
- **修復 PDF 模式下 `u` / `d` 半頁導航卡住問題**：
  - 解決 `moveHalfPage` 平滑滾動期間因目標行暫時在可視視窗外而被誤判為 `visible: false`（淺層休眠待機）的缺陷。
  - 在滾動動畫生命週期內強化可見性保護，確保游標持續保持接管狀態。
  - 擴展休眠待命狀態下的喚醒按鍵：除原本的 `j` 外，按下 `d`、`u`、`k` 亦能順暢喚醒並立即執行導航，徹底消除按鍵丟棄與死鎖狀況。

---

### English
#### 🚀 Features & Improvements
- **Dynamic PDF Viewer Zoom & Cursor Scaling**:
  - Full cursor scaling adaptation during PDF zoom in, zoom out, and fit-width operations, maintaining pixel-perfect alignment between the TextLayer and Canvas.
  - Stabilized page re-rendering with automatic current-page retention.
- **Automated PDF Test Suite (`PdfTest`)**:
  - Introduced `tests/pdf/` test suite and `npm run test:pdf` script benchmarked against the 110-page MIT xv6 RISC-V textbook.
  - Automated headless navigation testing, cross-page DOM penetration validation, and diagnostic telemetry.

#### 🐛 Bug Fixes
- **Fixed Half-Page (`u` / `d`) Navigation Freeze in PDF Mode**:
  - Eliminated premature visibility culling where `moveHalfPage` falsely marked the cursor as inactive/sleep (`visible: false`) while the physical smooth scroll was still in flight.
  - Added strict in-flight visibility protection during smooth scroll animation lifecycles.
  - Expanded standby wake-up keystrokes: in addition to `j`, pressing `d`, `u`, or `k` now seamlessly wakes up the cursor and executes the motion without dropped events.

---

## [v0.1.7] - 2026-10-15

### 繁體中文 (Traditional Chinese)
- **智慧自動主題與動態調色盤**：Popup 彈窗介面支援與當前網頁背景自動融合之智慧調色盤（支援多色動態萃取與高對比切換）。

### English
- **Smart Adaptive Theme & Dynamic Palette**: Added adaptive color theming for the popup interface that automatically harmonizes with the active web page background.

---

## [v0.1.6] - 2026-10-15

### 繁體中文 (Traditional Chinese)
- **ESC 鍵穿透與原生效能保護**：優化 ESC 按鍵邏輯，放行事件穿透給網頁原生 Modal 彈窗與全螢幕響應，避免快捷鍵衝突。
- **線上 PDF 載入增強**：修復線上 PDF 代理下載邏輯，妥善處理第三方擴充功能（如 Adobe Acrobat）衝突解包情境。

### English
- **ESC Key Passthrough**: Enabled natural event propagation on ESC keystrokes to prevent conflicts with native web modals and full-screen overlays.
- **Online PDF Loading Robustness**: Resolved online PDF fetching issues via background proxying and added conflict detection for third-party PDF extensions.

---

## [v0.1.5] - 2026-10-15

### 繁體中文 (Traditional Chinese)
- **智慧網頁主題偵測**：擴展背景色自動辨識演算法，精準在深色與淺色模式間動態切換游標樣式。

### English
- **Smart Adaptive Page Theming**: Enhanced automated background detection to intelligently switch between light and dark cursor palettes.

---

## [v0.1.4] - 2026-10-15

### 繁體中文 (Traditional Chinese)
- **翻頁回溯後照鏡 HUD (Rearview Mirror)**：在進行大跨度跳轉（如半頁翻頁或跳轉）時，於頂部微光彈出剛才閱讀的章節與文字片段。
- **動態超頻動能充能 (Kinetic Charge Overdrive)**：連續導航時觸發動態流動光效與微型拖尾加速。
- **極致狀態列 HUD 升級**：整合章節路徑（Breadcrumbs）、預估剩餘閱讀時間、計數前綴（Count Prefix）與暫存鍵緩衝提示徽章。
- **分頁專屬休眠與全域開關解耦**：單一分頁休眠不影響其他分頁之使用。

### English
- **Rearview Mirror Peek HUD**: Temporary HUD notification at the top displaying previous reading context and section headings upon long-distance jumps.
- **Kinetic Charge Overdrive Animation**: Responsive energy trail effect that charges dynamically during high-frequency keystroke navigation.
- **Status Bar HUD Enhancements**: Added section breadcrumbs, estimated remaining reading time, count prefix buffer, and pending key badges.
- **Per-Tab Sleep Decoupling**: Differentiated individual tab standby mode from the global extension toggle.

---

## [v0.1.3] - 2026-10-14

### 繁體中文 (Traditional Chinese)
- **Visual Line 整行選取模式 (`Shift + V`)**：支援整行選取、整行展開掃掠光效與行數統計。
- **純 CSS 物理排版閱讀作用域隔離**：採用純 CSSOM 物理特徵辨識主閱讀流，自動排除浮動側欄、年表卡片與導覽列。
- **一鍵版本檢查與更新工作流程**：在選項與彈窗頁面支援自動檢查新版本。

### English
- **Visual Line Selection Mode (`Shift + V`)**: Implemented full-line text selection with dynamic beam sweep effects and line counting telemetry.
- **Pure CSS Physical Scope Isolation**: Switched to strict CSSOM geometric layout inspection to prevent cursor leakage into sidebars and floating widgets.
- **One-Click Update Checker**: Added automated version checking and streamlined update workflow in settings.

---

## [v0.1.2] - 2026-10-14

### 繁體中文 (Traditional Chinese)
- **跳轉歷史堆疊與 Neovim 浮動選單**：支援 `''` 與 ` `` ` 跳回前次歷史位置，並具備 1-9 數字鍵快速跳轉清單 HUD。

### English
- **Jump History Stack & Neovim-Style Jump Menu**: Added jumplist navigation (`''` / ` `` `) and a dedicated floating HUD menu with 1-9 direct jump keys.

---

## [v0.1.1] - 2026-10-14

### 繁體中文 (Traditional Chinese)
- **黃金閱讀視口自適應平滑滾動**：大幅提升滾動跟隨精度與平滑阻尼體驗。
- **游標殘影對齊與自動化運動測試套件**：修正殘影發射方向，新增 `tests/motion` 自動化物理測試。

### English
- **Adaptive Viewport Smooth Scrolling**: Enhanced golden-ratio reading viewport tracking with calibrated Ease-Out Cubic damping.
- **Motion Trail Alignment & Automated Test Suite**: Corrected ghost trail departure physics and introduced the `tests/motion` headless test harness.

---

## [v0.1.0] - 2026-10-13

### 繁體中文 (Traditional Chinese)
- **初始正式發布**：
  - 核心 Vim 鍵盤閱讀導航 (`h/j/k/l`, `w/b/e`, `0/$`, `gg/G`)。
  - 沉浸式多行運動殘影（Motion Trails）與 Gruvbox 等多種禪意主題。
  - 視覺選取與 Yank 複製模式 (`v/y`)、自適應行高與多欄排版支援。

### English
- **Initial Public Release**:
  - Core Vim-style distraction-free reading cursor (`h/j/k/l`, `w/b/e`, `0/$`, `gg/G`).
  - Immersive multi-line motion trails and curated zen themes (Gruvbox, Nord, Tokyo Night, etc.).
  - Visual selection and Yank copy mode (`v/y`), dynamic line height adaptation, and multi-column web support.
