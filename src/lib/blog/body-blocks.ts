/**
 * 記事本文のブロック。Markdown の本文（rich_text）と、```cta で書いた外部サービスへのボタン（cta_button）、
 * ```cta-html で書いた ASP のテキスト広告（cta_html）、
 * ```goal-fit で書いた Goal Fit 診断への誘導（goal_fit）、
 * ```ad-insert で書いた挿入広告（ad_insert）を出現順に並べる。
 * CTA の書き間違いは記事を出さずにビルドとテストで止める（広告リンクが壊れたまま公開しない）
 */
export type RichTextBlock = { kind: "rich_text"; html: string };

export type CtaButtonBlock = {
  kind: "cta_button";
  label: string;
  url: string;
  note: string | null;
  /** 広告・アフィリエイトのリンク。rel="sponsored nofollow" を付ける。未入力は true */
  sponsored: boolean;
  /** ASP の広告コードに含まれる計測用の 1×1 画像の URL */
  trackingPixelUrl: string | null;
  linkHost: string;
};

/** ```goal-fit を書いた位置に出す Goal Fit 診断への誘導（中身は記事の goal から作る） */
export type GoalFitBlock = { kind: "goal_fit" };

/** ```ad-insert を書いた位置に出す挿入広告（文言・バナーは blog-ad-insert.tsx で共通） */
export type AdInsertBlock = { kind: "ad_insert" };

/** ```related を書いた位置に出す「あわせて読みたい記事」カード（slug で他記事を参照） */
export type RelatedPostBlock = { kind: "related_post"; slug: string };

/**
 * ```cta-html に書いた ASP のテキスト広告。
 * href / rel / 文言 / 計測 img は記事に書いた HTML のまま出す（装飾は CSS だけ）
 */
export type CtaHtmlBlock = {
  kind: "cta_html";
  html: string;
  linkHost: string;
};

export type BodyBlock = RichTextBlock | CtaButtonBlock | CtaHtmlBlock | GoalFitBlock | AdInsertBlock | RelatedPostBlock;

/** ASP が渡す形だけ受け付ける。属性の追加・並べ替え・自己終了の有無を変えない */
const CTA_HTML =
  /^<a href="(https:\/\/[^"]+)" rel="nofollow">([^<]+)<\/a><img src="(https:\/\/[^"]+)" width="1" height="1" style="border:none;" \/>$/;

/** ```cta-html の中身を、構造を変えずに出すボタンにする。形が違うときは例外 */
export function parseCtaHtmlBlock(value: string): CtaHtmlBlock {
  const html = value.trim();
  const matched = CTA_HTML.exec(html);
  if (!matched) {
    throw new Error(
      'cta-html は <a href="https://..." rel="nofollow">文言</a><img src="https://..." width="1" height="1" style="border:none;" /> の形で書いてください',
    );
  }
  const href = parseHttpsUrl(matched[1]);
  const pixel = parseHttpsUrl(matched[3]);
  if (!href || !pixel) throw new Error("cta-html の href と img の src は https:// で始まる URL にしてください");
  if (!matched[2].trim()) throw new Error("cta-html のリンク文言がありません");
  return { kind: "cta_html", html, linkHost: href.host };
}

const MAX_LABEL_LENGTH = 60;
const MAX_NOTE_LENGTH = 200;
const CTA_KEYS = new Set(["label", "url", "note", "sponsored", "tracking_pixel_url"]);

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/** https の URL だけ受け付ける（javascript: などを本文に出さない） */
export function parseHttpsUrl(value: unknown): URL | null {
  const raw = text(value);
  if (!raw) return null;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" ? url : null;
  } catch {
    return null;
  }
}

/** ```cta ブロックの中身（YAML を読んだ値）を CTA ボタンにする。不正なら理由つきで例外 */
export function parseCtaBlock(raw: unknown): CtaButtonBlock {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    throw new Error("cta ブロックは「label: ...」「url: ...」の形で書いてください");
  }
  const item = raw as Record<string, unknown>;
  const unknownKeys = Object.keys(item).filter((key) => !CTA_KEYS.has(key));
  if (unknownKeys.length > 0) throw new Error(`cta ブロックに使えない項目があります: ${unknownKeys.join(", ")}`);

  const label = text(item.label);
  if (!label) throw new Error("cta ブロックの label（ボタンの文言）がありません");
  if (label.length > MAX_LABEL_LENGTH) throw new Error(`cta ブロックの label は ${MAX_LABEL_LENGTH} 文字以内にしてください`);

  const url = parseHttpsUrl(item.url);
  if (!url) throw new Error("cta ブロックの url は https:// で始まる URL にしてください");

  const note = text(item.note);
  if (note.length > MAX_NOTE_LENGTH) throw new Error(`cta ブロックの note は ${MAX_NOTE_LENGTH} 文字以内にしてください`);

  if (item.sponsored !== undefined && typeof item.sponsored !== "boolean") {
    throw new Error("cta ブロックの sponsored は true か false にしてください");
  }

  let trackingPixelUrl: string | null = null;
  if (item.tracking_pixel_url !== undefined && item.tracking_pixel_url !== null) {
    const pixel = parseHttpsUrl(item.tracking_pixel_url);
    if (!pixel) throw new Error("cta ブロックの tracking_pixel_url は https:// で始まる URL にしてください");
    trackingPixelUrl = pixel.href;
  }

  return {
    kind: "cta_button",
    label,
    url: url.href,
    note: note || null,
    sponsored: item.sponsored !== false,
    trackingPixelUrl,
    linkHost: url.host,
  };
}

const RELATED_KEYS = new Set(["slug"]);

/** ```related ブロックの中身（YAML）を関連記事カードにする */
export function parseRelatedBlock(raw: unknown): RelatedPostBlock {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    throw new Error("related ブロックは「slug: 記事スラッグ」の形で書いてください");
  }
  const item = raw as Record<string, unknown>;
  const unknownKeys = Object.keys(item).filter((key) => !RELATED_KEYS.has(key));
  if (unknownKeys.length > 0) throw new Error(`related ブロックに使えない項目があります: ${unknownKeys.join(", ")}`);

  const slug = text(item.slug);
  if (!slug) throw new Error("related ブロックの slug（記事スラッグ）がありません");
  if (!/^[a-z0-9][a-z0-9_-]*$/i.test(slug)) {
    throw new Error("related ブロックの slug は英数字・ハイフン・アンダースコアにしてください");
  }
  return { kind: "related_post", slug };
}
