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

/** アフィB ユニゾンキャリア（転職サービス記事 category: career 用。スクール記事と同じカード型レイアウト） */
export const UNISON_CAREER_AD_INSERT: BlogAdInsertSchoolContent = {
  eyebrow: "【ユニゾンキャリア】",
  catchCopy: "IT・Web専門の転職エージェントが、内部情報から年収交渉まで伴走！",
  points: [
    {
      title: (
        <>
          求人票にない<span className="w8-mark">内部情報</span>まで共有
        </>
      ),
      desc: "企業の人事や現場のエンジニアに直接ヒアリング。賞与額や案件比率など、求人票に載らない情報まで伝えます",
    },
    {
      title: (
        <>
          過去の支援実績に基づく<span className="w8-mark">年収交渉</span>
        </>
      ),
      desc: "企業ごとの選考データを基にした面接対策から、内定後の年収交渉まで対応します",
    },
    {
      title: (
        <>
          <span className="w8-mark">大量応募はしない</span>、完全無料で相談できる
        </>
      ),
      desc: "本人の同意がない応募はしません。登録から入社まで費用はかからず、始業前・終業後の面談にも対応します",
    },
  ],
  note: (
    <>
      IT転職を考えるなら、<strong>内部情報と年収交渉まで頼れるユニゾンキャリア</strong>。
      <br />
      まずはバナーから<strong>公式サイト</strong>で無料の転職相談を確認しましょう。
    </>
  ),
  bannerLead: "＼ユニゾンキャリアの公式サイトへ／",
  // ASP（アフィB）提供の HTML。href / rel / 計測 img は改変しない
  bannerHtml:
    '<a href="https://t.afi-b.com/visit.php?a=i16264U-d523569I&p=b999227R" rel="nofollow"><img src="https://www.afi-b.com/upload_image/16264-1758058553-3.png" width="300" height="250" style="border:none;" alt="IT・WEBエンジニア専門の転職サービス" /></a><img src="https://t.afi-b.com/lead/i16264U/b999227R/d523569I" width="1" height="1" style="border:none;" />',
};

/** もしも ウズウズIT（現在は未使用。必要なら career の挿入広告に切り替えられる） */
export const UZUZ_IT_AD_INSERT: BlogAdInsertSchoolContent = {
  eyebrow: "【ウズウズIT】",
  catchCopy: "20代のIT就職を、学習動画と企業別の面接対策でダブルサポート！",
  points: [
    {
      title: (
        <>
          企業ごとに<span className="w8-mark">約1時間</span>の面接対策
        </>
      ),
      desc: "選考が入るたびに、IT専門アドバイザーがオーダーメイドで面接対策を実施。書類添削や推薦状の作成にも対応します",
    },
    {
      title: (
        <>
          <span className="w8-mark">800本</span>のIT学習動画で基礎から学べる
        </>
      ),
      desc: "いつでも、どこでも学べる学習コンテンツで、IT学習と就職をダブルサポート。キャリア相談は回数無制限（29歳以下限定）です",
    },
    {
      title: (
        <>
          <span className="w8-mark">ブラック企業を排除</span>、入社後の相談も期限なし
        </>
      ),
      desc: "紹介先は実際に訪問して労働環境や教育体制を確認。入社後の相談に期限はありません",
    },
  ],
  note: (
    <>
      20代でIT職への就職・転職を目指すなら、<strong>学習動画と面接対策が揃うウズウズIT</strong>。
      <br />
      まずはバナーから<strong>公式サイト</strong>で無料の就職サポートを確認しましょう。
    </>
  ),
  bannerLead: "＼ウズウズITの公式サイトへ／",
  // ASP 提供の HTML。href / rel / referrerpolicy / attributionsrc / 計測 img は改変しない
  bannerHtml:
    '<a href="//af.moshimo.com/af/c/click?a_id=5873880&p_id=3833&pc_id=9465&pl_id=53448" rel="nofollow" referrerpolicy="no-referrer-when-downgrade" attributionsrc><img src="//image.moshimo.com/af-img/2596/000000053448.png" width="300" height="250" style="border:none;"></a><img src="//i.moshimo.com/af/i/impression?a_id=5873880&p_id=3833&pc_id=9465&pl_id=53448" width="1" height="1" style="border:none;" loading="lazy">',
};

/** もしも バイテックGEEK（スクール記事 category: school 用） */
export const BYTECH_GEEK_AD_INSERT: BlogAdInsertSchoolContent = {
  eyebrow: "【バイテックGEEK】",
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

/** ```ad-insert``` 用。career=ユニゾンキャリア、school=バイテックGEEK、それ以外=Remoful */
export function BlogAdInsert({ categoryId }: { categoryId?: string }) {
  if (categoryId === "career") {
    return <BlogAdInsertSchoolTemplate content={UNISON_CAREER_AD_INSERT} />;
  }
  if (categoryId === "school") {
    return <BlogAdInsertSchoolTemplate content={BYTECH_GEEK_AD_INSERT} />;
  }
  return <BlogAdInsertTemplate content={REMOFUL_AD_INSERT} />;
}
