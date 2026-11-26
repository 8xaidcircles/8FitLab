/**
 * 旧テンプレート（デモ記事・WordPress風URL）のパス判定。
 * 現行の公開記事は /blog/ 配下のみ。これらは恒久的に 410 を返す。
 */
export function isLegacyTemplatePath(pathname: string): boolean {
  const path = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  if (path === "/category" || path.startsWith("/category/")) return true;
  // /YYYY/MM/DD または /YYYY/MM/DD/slug...
  return /^\/\d{4}\/\d{2}\/\d{2}(?:\/|$)/.test(path);
}
