import { cursorStore } from '../cursorStore';
import { TextTarget } from '../wordNavigator';
import { isSmoothScrolling } from '../../utils/smoothScroller';
import { NavDirection } from './types';

/**
 * 翻頁回溯後照鏡 (Rearview Mirror HUD) 與 0ms 背景快照快取管理員
 */
export class RearviewManager {
  private static readonly SNAPSHOT_CROP_HEIGHT = 92;

  private cachedSnapshotUrl: string | null = null;
  private cachedDirtyTop = 0;
  private snapshotTimer: ReturnType<typeof setTimeout> | null = null;
  private lastSnapshotTime = 0;

  private getMirrorElement(): HTMLElement | null {
    const host = document.getElementById('muzen-cursor-host-root');
    return (host?.shadowRoot?.querySelector('.muzen-rearview-mirror') as HTMLElement | null) ?? null;
  }

  /**
   * 判斷即將裁切的快照垂直範圍是否會與目前顯示中的後照鏡重疊
   * (僅於文章最頂端 scrollY = 0 無法再往上留白時可能發生)
   */
  private doesCropOverlapMirror(mirrorEl: HTMLElement): boolean {
    if (!cursorStore.getState().isRearviewOpen) return false;
    const mirrorRect = mirrorEl.getBoundingClientRect();
    if (mirrorRect.height <= 0) return false;

    const curRect = cursorStore.getState().rect;
    if (!curRect) return true;

    const targetH = RearviewManager.SNAPSHOT_CROP_HEIGHT;
    const rawCropY = (curRect.y + curRect.height / 2) - targetH / 2;
    const srcCropY = Math.max(0, Math.min(window.innerHeight - targetH, rawCropY));
    const cropBottom = srcCropY + targetH;

    return srcCropY < mirrorRect.bottom + 8 && cropBottom > mirrorRect.top - 8;
  }

  /**
   * 預先在背景擷取當前視窗快照 (防抖 200ms)
   * - 若頁面仍在平滑滾動中，順延 120ms 等畫面穩定再拍
   * - 拍攝當下若後照鏡開啟，記錄頂部污染高度 (dirtyTop)，避免裁切到舊後照鏡
   * - 若裁切區域真的重疊到後照鏡 (例如文章最頂端)，直接跳過本次重拍以避免拍到自己且零閃爍
   */
  public requestBackgroundSnapshot(): void {
    const schedule = (delayMs: number) => {
      if (this.snapshotTimer) {
        clearTimeout(this.snapshotTimer);
      }
      this.snapshotTimer = setTimeout(() => {
        this.snapshotTimer = null;
        if (isSmoothScrolling()) {
          schedule(120);
          return;
        }
        const now = Date.now();
        if (now - this.lastSnapshotTime < 250) return;
        const mirrorEl = this.getMirrorElement();
        if (mirrorEl && this.doesCropOverlapMirror(mirrorEl)) return;
        const capturedDirtyTop = (mirrorEl && cursorStore.getState().isRearviewOpen)
          ? Math.max(0, mirrorEl.getBoundingClientRect().bottom + 8)
          : 0;
        try {
          if (typeof chrome !== 'undefined' && chrome.runtime?.sendMessage) {
            chrome.runtime.sendMessage({ type: 'CAPTURE_TAB_SNAPSHOT' }, (resp) => {
              if (!chrome.runtime.lastError && resp && resp.success && resp.dataUrl) {
                this.cachedSnapshotUrl = resp.dataUrl;
                this.cachedDirtyTop = capturedDirtyTop;
                this.lastSnapshotTime = Date.now();
              }
            });
          }
        } catch {
          // 忽略通訊例外
        }
      }, delayMs);
    };

    schedule(200);
  }

  /**
   * 觸發翻頁回溯後照鏡 (Rearview Mirror HUD)
   * 擷取剛才出發點的真實畫面快照與游標座標，供後照鏡 HUD 即時對齊閱讀記憶
   */
  public triggerNotice(
    target: TextTarget | null,
    direction: NavDirection,
    sectionTitle: string
  ): void {
    if (!target) return;
    const { node, offset } = target;
    const len = node.textContent?.length || 0;
    if (len === 0) return;

    try {
      const snippet = this.extractSentenceSnippet(node, offset);
      const curRect = cursorStore.getState().rect;
      const snapshot = this.cachedSnapshotUrl;
      const dpr = window.devicePixelRatio || 1;
      const scrollY = window.scrollY;

      if (snippet && snippet.length > 0) {
        cursorStore.setState({
          rearviewNotice: {
            text: snippet,
            direction,
            sectionTitle,
            timestamp: performance.now(),
            snapshotUrl: snapshot || undefined,
            snapshotDirtyTop: snapshot ? this.cachedDirtyTop : 0,
            cursorRect: curRect ? { ...curRect } : undefined,
            devicePixelRatio: dpr,
            scrollY
          }
        });
      }
    } catch {
      // 容錯防禦
    }
  }

  /**
   * 擷取游標所在位置之句子文字摘要 (前後各截取 22~32 字元)
   */
  private extractSentenceSnippet(node: Text, offset: number): string {
    const raw = node.textContent || '';
    if (!raw.trim()) return '';

    const textLen = raw.length;
    const safeOffset = Math.min(offset, Math.max(0, textLen - 1));

    const start = Math.max(0, safeOffset - 22);
    const end = Math.min(textLen, safeOffset + 32);

    let snippet = raw.slice(start, end).replace(/\s+/g, ' ').trim();
    if (start > 0) snippet = '…' + snippet;
    if (end < textLen) snippet = snippet + '…';

    return snippet;
  }

  public destroy(): void {
    if (this.snapshotTimer) {
      clearTimeout(this.snapshotTimer);
      this.snapshotTimer = null;
    }
    this.cachedSnapshotUrl = null;
    this.cachedDirtyTop = 0;
  }
}
