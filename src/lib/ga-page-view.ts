import { analyticsPageKey, sanitizeAnalyticsUrl, sanitizeReferrer } from "@/lib/analytics";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** 直前に GA へ送ったサニタイズ済み page_location（次の page_referrer に使う） */
let lastSentPageLocation: string | null = null;

/** 直前に送った pathname+search（Strict Mode などの二重実行を防ぐ） */
let lastSentPageKey: string | null = null;

/** テスト用にモジュール状態を初期化する */
export function resetGaPageViewStateForTests(): void {
  lastSentPageLocation = null;
  lastSentPageKey = null;
}

/**
 * 手動の page_view を 1 回送る。同じ pathname・search の連続送信はスキップする。
 * 1. gtag("set", …) で以降のイベント用の既定値を更新
 * 2. gtag("event", "page_view", …)
 */
export function sendGaPageView(pathname: string, search: string, href: string, origin: string, documentReferrer: string): boolean {
  const key = analyticsPageKey(pathname, search);
  if (key === lastSentPageKey) return false;

  const { page_location, page_path } = sanitizeAnalyticsUrl(href, origin);
  const page_referrer = lastSentPageLocation ?? sanitizeReferrer(documentReferrer);
  const page_title = typeof document !== "undefined" ? document.title : "";

  const fields = { page_location, page_path, page_title, page_referrer };
  try {
    window.gtag?.("set", fields);
    window.gtag?.("event", "page_view", fields);
  } catch {
    return false;
  }

  lastSentPageKey = key;
  lastSentPageLocation = page_location;
  return true;
}
