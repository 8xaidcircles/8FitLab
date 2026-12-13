import type { ReactNode } from "react";

/**
 * 記事本文の挿入広告テンプレート（```ad-insert）。
 * バナー／CTA の ASP HTML は計測のため属性・URL を改変せず埋め込む（文言のみ差し替え可）。
 */

export type BlogAdInsertContent = {
  /** 左上の注目バッジ文言 */
  badge: string;
  /** ASP 提供のバナー HTML（クリック + インプレッション） */
  bannerHtml: string;
  /** 箇条書き本文（強調は <span className="w8-adinsert__em">） */
  bullets: ReactNode;
  /** ASP 提供のテキスト広告 HTML（自由テキスト部分だけ差し替え、CSS でボタン化） */
  ctaHtml: string;
};

export type BlogAdInsertPoint = {
  title: ReactNode;
  desc: string;
};

/** スクール記事用の新レイアウト（w8-adinsert__head / points） */
export type BlogAdInsertSchoolContent = {
  eyebrow: string;
  title: string;
  catchCopy: string;
  points: BlogAdInsertPoint[];
  note: ReactNode;
  bannerLead: string;
  /** ASP 提供のバナー HTML（クリック + インプレッション）。属性・URL は改変しない */
  bannerHtml: string;
};

/** もしま Remoful */
export const REMOFUL_AD_INSERT: BlogAdInsertContent = {
  badge: "注目💡リモート求人に特化",
  bannerHtml:
    '<a href="//af.moshimo.com/af/c/click?a_id=5873824&p_id=5870&pc_id=16301&pl_id=75329" rel="nofollow" referrerpolicy="no-referrer-when-downgrade" attributionsrc><img src="//image.moshimo.com/af-img/1052/000000075329.png" width="504" height="504" style="border:none;"></a><img src="//i.moshimo.com/af/i/impression?a_id=5873824&p_id=5870&pc_id=16301&pl_id=75329" width="1" height="1" style="border:none;" loading="lazy">',
  bullets: (
    <>
      ・リモート求人に特化し、<span className="w8-adinsert__em">希望に合う案件を選りすぐって紹介！</span>
      <br />
      ・競争率の高いリモート求人も、<span className="w8-adinsert__em">企業の実態まで踏まえて伴走！</span>
      <br />
      ・無理な勧誘は一切なし。<span className="w8-adinsert__em">無料のキャリア相談</span>から始められる！
    </>
  ),
  // 自由テキストのみ変更。href / rel / referrerpolicy / attributionsrc / 計測 img はそのまま
  ctaHtml:
    '<a href="//af.moshimo.com/af/c/click?a_id=5873824&p_id=5870&pc_id=16301&pl_id=75201" rel="nofollow" referrerpolicy="no-referrer-when-downgrade" attributionsrc>Remofulで無料相談する</a><img src="//i.moshimo.com/af/i/impression?a_id=5873824&p_id=5870&pc_id=16301&pl_id=75201" width="1" height="1" style="border:none;" loading="lazy">',
};

/** もしも ウズウズIT（転職サービス記事 category: career 用） */
export const UZUZ_IT_AD_INSERT: BlogAdInsertContent = {
  badge: "注目💡20代のIT就職・転職を徹底サポート",
  bannerHtml:
    '<a href="//af.moshimo.com/af/c/click?a_id=5873880&p_id=3833&pc_id=9465&pl_id=53448" rel="nofollow" referrerpolicy="no-referrer-when-downgrade" attributionsrc><img src="//image.moshimo.com/af-img/2596/000000053448.png" width="300" height="250" style="border:none;"></a><img src="//i.moshimo.com/af/i/impression?a_id=5873880&p_id=3833&pc_id=9465&pl_id=53448" width="1" height="1" style="border:none;" loading="lazy">',
  bullets: (
    <>
      ・IT専門アドバイザーが<span className="w8-adinsert__em">企業ごとに約1時間の面接対策</span>まで無料で伴走！
      <br />
      ・いつでも学べる<span className="w8-adinsert__em">800本のIT学習動画</span>で、IT学習＆就職をダブルサポート！
      <br />
      ・厳しい自社基準で<span className="w8-adinsert__em">ブラック企業を徹底排除</span>。入社後の相談も期限なし！
    </>
  ),
  // 自由テキストのみ変更。href / rel / referrerpolicy / attributionsrc / 計測 img はそのまま
  ctaHtml:
    '<a href="//af.moshimo.com/af/c/click?a_id=5873880&p_id=3833&pc_id=9465&pl_id=53272" rel="nofollow" referrerpolicy="no-referrer-when-downgrade" attributionsrc>ウズウズITに無料登録する</a><img src="//i.moshimo.com/af/i/impression?a_id=5873880&p_id=3833&pc_id=9465&pl_id=53272" width="1" height="1" style="border:none;" loading="lazy">',
};

/** もしも バイテックGEEK（スクール記事 category: school 用） */
export const BYTECH_GEEK_AD_INSERT: BlogAdInsertSchoolContent = {
  eyebrow: "【未経験・非エンジニアでも受講可】",
  title: "バイテックGEEKで、IT初心者でもAI開発スキルが身につく",
  catchCopy: "全エンジニア必携の次世代スキル『Claude Code』が学べる！",
  points: [
    {
      title: (
        <>
          <span className="w8-mark">コード不要</span>でAIが実装
        </>
      ),
      desc: "Claude Codeに指示するだけで設計・実装・修正まで任せられます。文法から一から学ぶ必要はありません",
    },
    {
      title: (
        <>
          現役講師が<span className="w8-mark">個別伴走</span>
        </>
      ),
      desc: "定期面談・ライブレッスン・チャットサポートで、目標と進捗に合わせて最後まで伴走します",
    },
    {
      title: (
        <>
          最短<span className="w8-mark">2ヶ月</span>で「作れる人」へ
        </>
      ),
      desc: "環境構築からWebアプリ開発・業務自動化まで、5フェーズ44レッスンで段階的に学べます",
    },
  ],
  note: (
    <>
      未経験からAI開発を学ぶなら、<strong>Claude Code特化のバイテックGEEK</strong>。
      <br />
      まずはバナーから<strong>公式サイト</strong>で無料カウンセリングを確認しましょう。
    </>
  ),
  bannerLead: "＼バイテックGEEKの公式サイトへ／",
  bannerHtml:
    '<a href="//af.moshimo.com/af/c/click?a_id=5873850&p_id=7629&pc_id=22069&pl_id=95324" rel="nofollow" referrerpolicy="no-referrer-when-downgrade" attributionsrc><img src="//image.moshimo.com/af-img/5991/000000095324.png" width="300" height="250" style="border:none;"></a><img src="//i.moshimo.com/af/i/impression?a_id=5873850&p_id=7629&pc_id=22069&pl_id=95324" width="1" height="1" style="border:none;" loading="lazy">',
};

/** 挿入広告の見た目テンプレート（色・余白は blog-decor.css の .w8-adinsert*） */
export function BlogAdInsertTemplate({ content }: { content: BlogAdInsertContent }) {
  return (
    <aside className="w8-adinsert-stack" aria-label="広告">
      <div className="w8-adinsert">
        <div className="w8-adinsert__badge">{content.badge}</div>
        <div className="w8-adinsert__visual" dangerouslySetInnerHTML={{ __html: content.bannerHtml }} />
        <div className="w8-adinsert__bullets">{content.bullets}</div>
        <div className="w8-adinsert__cta-wrap" dangerouslySetInnerHTML={{ __html: content.ctaHtml }} />
      </div>
    </aside>
  );
}

/** スクール記事用の新レイアウト */
export function BlogAdInsertSchoolTemplate({ content }: { content: BlogAdInsertSchoolContent }) {
  return (
    <aside className="w8-adinsert-stack" aria-label="広告">
      <div className="w8-adinsert w8-adinsert--school">
        <div className="w8-adinsert__head">
          <p className="w8-adinsert__eyebrow">{content.eyebrow}</p>
          <p className="w8-adinsert__title">{content.title}</p>
          <p className="w8-adinsert__catch">{content.catchCopy}</p>
        </div>
        <div className="w8-adinsert__body">
          <div className="w8-adinsert__panel">
            <ul className="w8-adinsert__points">
              {content.points.map((point, i) => (
                <li key={i}>
                  <span className="w8-adinsert__check" aria-hidden="true">
                    ✔︎
                  </span>
                  <div className="w8-adinsert__point">
                    <p className="w8-adinsert__point-title">{point.title}</p>
                    <p className="w8-adinsert__point-desc">{point.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <p className="w8-adinsert__note">{content.note}</p>
          <div className="w8-adinsert__banner">
            <div className="sousyoku-banner-wrap sousyoku-banner-wrap--compact">
              <p>{content.bannerLead}</p>
              <div dangerouslySetInnerHTML={{ __html: content.bannerHtml }} />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

/** ```ad-insert``` 用。career=ウズウズIT、school=バイテックGEEK、それ以外=Remoful */
export function BlogAdInsert({ categoryId }: { categoryId?: string }) {
  if (categoryId === "career") {
    return <BlogAdInsertTemplate content={UZUZ_IT_AD_INSERT} />;
  }
  if (categoryId === "school") {
    return <BlogAdInsertSchoolTemplate content={BYTECH_GEEK_AD_INSERT} />;
  }
  return <BlogAdInsertTemplate content={REMOFUL_AD_INSERT} />;
}
