import { TrackClick } from "@/components/track-click";
import type { CtaButtonBlock, CtaHtmlBlock } from "@/lib/blog/body-blocks";

// 記事本文中の外部サービスへのボタン（Markdown の ```cta）。
// 広告リンクは ASP コード相当の rel / referrerPolicy / attributionsrc と計測ピクセルを付ける
export function BlogCtaButton({ block, articleId, positionIndex }: { block: CtaButtonBlock; articleId: string; positionIndex: number }) {
  return (
    <div className="relative py-4 text-center">
      <TrackClick
        event="blog_cta_clicked"
        data={{
          article_id: articleId,
          position_index: positionIndex,
          link_host: block.linkHost,
          sponsored: block.sponsored,
        }}
      >
        <a
          href={block.url}
          target="_blank"
          rel={block.sponsored ? "sponsored nofollow noopener" : "noopener"}
          referrerPolicy={block.sponsored ? "no-referrer-when-downgrade" : undefined}
          {...(block.sponsored ? { attributionsrc: "" } : {})}
          className="w8-cta-btn"
        >
          {block.label}
        </a>
      </TrackClick>
      {block.note && <p className="mt-3 text-xs leading-relaxed text-muted">{block.note}</p>}
      {block.trackingPixelUrl && (
        // ASP の計測用画像は広告コードどおりの URL を直接読み込む必要があり、next/image の最適化を通せない
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={block.trackingPixelUrl}
          width={1}
          height={1}
          alt=""
          loading="lazy"
          style={{ border: "none" }}
          className="absolute h-px w-px opacity-0"
        />
      )}
    </div>
  );
}

// ASP のテキスト広告 HTML をそのまま出し、見た目だけ既存の CTA ボタンにそろえる
export function BlogCtaHtml({ block, articleId, positionIndex }: { block: CtaHtmlBlock; articleId: string; positionIndex: number }) {
  return (
    <div className="relative py-4 text-center">
      <TrackClick
        event="blog_cta_clicked"
        data={{
          article_id: articleId,
          position_index: positionIndex,
          link_host: block.linkHost,
          sponsored: true,
        }}
      >
        <div className="w8-cta-html" dangerouslySetInnerHTML={{ __html: block.html }} />
      </TrackClick>
    </div>
  );
}
