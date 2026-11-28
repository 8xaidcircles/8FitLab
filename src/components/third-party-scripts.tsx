import Script from "next/script";
import { ga4InitScript } from "@/lib/analytics";
import { ADSENSE_CLIENT_ID, GA_MEASUREMENT_ID } from "@/lib/site";

/** Google アナリティクス 4 と Google AdSense（自動広告）のタグ。ID が未設定のものは読み込まない */
export function ThirdPartyScripts() {
  return (
    <>
      {GA_MEASUREMENT_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
          {/* 自動 page_view は止め、page_location / page_path はサニタイズ済みで config する。page_view 本体は AnalyticsPageView */}
          <Script id="ga4-init" strategy="afterInteractive">
            {ga4InitScript(GA_MEASUREMENT_ID)}
          </Script>
        </>
      )}
      {/* next/script は AdSense が対応していない data-nscript 属性を付けるため、通常の script で読み込む */}
      {ADSENSE_CLIENT_ID && (
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
          crossOrigin="anonymous"
        />
      )}
    </>
  );
}
