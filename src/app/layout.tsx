import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import Link from "next/link";
import { Suspense } from "react";
import { AnalyticsPageView } from "@/components/analytics-page-view";
import { Logo } from "@/components/logo";
import { StructuredData } from "@/components/StructuredData";
import { ThirdPartyScripts } from "@/components/third-party-scripts";
import { loadGoals } from "@/lib/career-match";
import { ADSENSE_CLIENT_ID, ORGANIZATION_URL, SITE_DESCRIPTION, SITE_NAME, SITE_ORIGIN } from "@/lib/site";
import "./globals.css";

const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

/** Impact.com（Udemy アフィリエイト）のサイト所有権確認トークン */
const IMPACT_SITE_VERIFICATION = "7c77e7a7-3dfc-46c2-816a-21575f02d697";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: `${SITE_NAME} | エンジニアに、フィットするキャリアを。`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    siteName: SITE_NAME,
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: "/og-image-1200x630.png",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} | Goalから逆算して、エンジニアのキャリアをつくる`,
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/og-image-1200x630.png"] },
  // AdSense のサイト所有権の確認用
  ...(ADSENSE_CLIENT_ID && { other: { "google-adsense-account": ADSENSE_CLIENT_ID } }),
  // Impact (Udemy アフィリエイト) — Metadata API は content 属性で出力する
  verification: {
    other: {
      "impact-site-verification": IMPACT_SITE_VERIFICATION,
    },
  },
};

const NAV = [
  { href: "/goal-fit", label: "Goal Fit" },
  { href: "/blog", label: "Blog" },
];

const FOOTER_LINKS = [
  { href: ORGANIZATION_URL, label: "運営元" },
  { href: "/privacy-policy", label: "プライバシーポリシー" },
  { href: "/cookie-policy", label: "Cookie・外部送信" },
  { href: `${ORGANIZATION_URL}/terms-of-service`, label: "利用規約" },
  { href: "/disclaimer", label: "免責事項" },
  { href: "/disclaimer#licenses", label: "データ出典" },
  { href: "/contact", label: "問い合わせ" },
];

const COPYRIGHT_YEAR = 2026;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const goals = await loadGoals();
  return (
    <html lang="ja" className={`${notoSansJp.variable} h-full antialiased`}>
      <head>
        {/* Impact 公式スニペットは value 属性（型に無いため spread）。Metadata API の content 版と併用 */}
        <meta
          name="impact-site-verification"
          content={IMPACT_SITE_VERIFICATION}
          {...{ value: IMPACT_SITE_VERIFICATION }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        {/* Impact「ページ内容に貼り付け」用（クローラが head の value を拾えない場合のフォールバック） */}
        <span className="absolute h-px w-px overflow-hidden whitespace-nowrap border-0 p-0" style={{ clip: "rect(0, 0, 0, 0)" }} aria-hidden="true">
          {IMPACT_SITE_VERIFICATION}
        </span>
        <StructuredData />
        <div className="bg-brand-gradient h-1" />
        <header className="border-b border-line bg-white/90 backdrop-blur">
          <div className="mx-auto flex min-h-16 max-w-5xl items-center justify-between gap-3 px-4 py-2">
            <Logo />
            <nav className="flex shrink-0 items-center gap-1 text-sm font-medium">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-2 py-2 text-xs text-muted transition-colors hover:bg-sky-soft hover:text-indigo min-[360px]:px-3 min-[360px]:text-sm"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="mt-16 border-t border-line bg-white">
          <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 text-sm text-muted md:grid-cols-[1fr_2fr] md:gap-10">
            <Logo />
            <nav aria-labelledby="footer-categories">
              <p id="footer-categories" className="text-xs font-bold tracking-widest text-sky">
                JOB CATEGORY
                <span className="ml-2 font-bold tracking-normal text-ink">職種別カテゴリ</span>
              </p>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3">
                {goals.map((goal) => (
                  <li key={goal.goal_id} className="min-w-0">
                    <Link
                      href={`/blog/category/${goal.goal_id}`}
                      className="group flex items-start gap-1.5 py-1 text-xs leading-snug transition-colors hover:text-indigo"
                    >
                      <span aria-hidden className="text-sky transition-transform group-hover:translate-x-0.5">
                        ›
                      </span>
                      <span className="group-hover:underline">{goal.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="border-t border-line">
            <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-5 text-xs text-muted md:flex-row md:items-center md:justify-between">
              <nav aria-label="フッターメニュー">
                <ul className="flex flex-wrap gap-x-5 gap-y-2">
                  {FOOTER_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="hover:text-indigo hover:underline">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <p>
                © {COPYRIGHT_YEAR} - {SITE_NAME}. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
        <ThirdPartyScripts />
        {/* useSearchParams のため Suspense で囲む。ルートに 1 か所だけ置く */}
        <Suspense fallback={null}>
          <AnalyticsPageView />
        </Suspense>
      </body>
    </html>
  );
}
