// 結果ページの URL は閲覧の鍵になるため、Google アナリティクスなど外部の計測には assessmentId を送らない

/** /goal-fit/result/<UUID>（大文字・小文字）にマッチ。以降の /learning-path などは残す */
const RESULT_PATH_PATTERN = /^\/goal-fit\/result\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?=\/|$)/i;

const SANITIZED_RESULT_PREFIX = "/goal-fit/result/[id]";

export function isResultPath(pathname: string): boolean {
  return RESULT_PATH_PATTERN.test(pathname) || pathname === SANITIZED_RESULT_PREFIX || pathname.startsWith(`${SANITIZED_RESULT_PREFIX}/`);
}

/** /goal-fit/result/<UUID>（以降の /learning-path などは残す）の UUID を [id] に置き換える */
export function sanitizeAnalyticsPath(pathname: string): string {
  return pathname.replace(RESULT_PATH_PATTERN, SANITIZED_RESULT_PREFIX);
}

/**
 * クエリを整形する。結果ページはすべて取り除き、それ以外は utm_* を残し internal を取り除く。
 * ハッシュは呼び出し側で URL から除く。
 */
function sanitizeSearchParams(pathname: string, searchParams: URLSearchParams): string {
  if (isResultPath(pathname)) return "";

  const next = new URLSearchParams();
  for (const [key, value] of searchParams.entries()) {
    if (key === "internal") continue;
    next.append(key, value);
  }
  const serialized = next.toString();
  return serialized ? `?${serialized}` : "";
}

/** GA に送る page_location / page_path。UUID を [id] にし、ハッシュを除き、クエリを整形する */
export function sanitizeAnalyticsUrl(href: string, origin: string): { page_location: string; page_path: string } {
  let url: URL;
  try {
    url = new URL(href, origin);
  } catch {
    const page_path = "/";
    return { page_location: `${origin}${page_path}`, page_path };
  }

  const page_path = sanitizeAnalyticsPath(url.pathname);
  const search = sanitizeSearchParams(page_path, url.searchParams);
  return {
    page_location: `${origin}${page_path}${search}`,
    page_path,
  };
}

/** document.referrer や直前ページの URL を、同じ規則でサニタイズする（空なら空のまま） */
export function sanitizeReferrer(ref: string): string {
  const trimmed = ref.trim();
  if (!trimmed) return "";
  try {
    const url = new URL(trimmed);
    const { page_location } = sanitizeAnalyticsUrl(url.href, url.origin);
    return page_location;
  } catch {
    return "";
  }
}

/** 現在のブラウザ URL から、GA に渡す page_location / page_path を作る */
export function currentSanitizedPage(): { page_location: string; page_path: string } {
  return sanitizeAnalyticsUrl(window.location.href, window.location.origin);
}

/** GA に送る event_data から assessment_id を取り除く（元のオブジェクトは変更しない） */
export function toAnalyticsEventData(data: Record<string, unknown>): Record<string, unknown> {
  const rest = { ...data };
  delete rest.assessment_id;
  return rest;
}

/**
 * gtag("config") に渡す引数。send_page_view は必ず false。
 * page_location / page_path はサニタイズ済み。
 */
export function gaConfigParams(href: string, origin: string): {
  send_page_view: false;
  page_location: string;
  page_path: string;
} {
  const { page_location, page_path } = sanitizeAnalyticsUrl(href, origin);
  return { send_page_view: false, page_location, page_path };
}

/**
 * next/script 用の GA4 初期化スクリプト本文。
 * ブラウザ上で現在 URL をサニタイズして config する（sanitizeAnalyticsUrl と同じ規則）。
 */
export function ga4InitScript(measurementId: string): string {
  return `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());(function(){var re=/\\/goal-fit\\/result\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?=\\/|$)/i;var path=location.pathname.replace(re,"/goal-fit/result/[id]");var isResult=path==="/goal-fit/result/[id]"||path.indexOf("/goal-fit/result/[id]/")===0;var q="";if(!isResult){var sp=new URLSearchParams(location.search);sp.delete("internal");var s=sp.toString();if(s)q="?"+s;}var loc=location.origin+path+q;gtag("config","${measurementId}",{send_page_view:false,page_location:loc,page_path:path});})();`;
}

/** page_view の連続二重送信を防ぐキー（pathname + search） */
export function analyticsPageKey(pathname: string, search: string): string {
  const normalizedSearch = search.startsWith("?") || search === "" ? search : `?${search}`;
  return `${pathname}${normalizedSearch}`;
}
