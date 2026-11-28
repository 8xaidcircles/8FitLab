"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { sendGaPageView } from "@/lib/ga-page-view";

// gtag は afterInteractive の初期化スクリプトで定義されるため、初回表示では少し待つ
const WAIT_INTERVAL_MS = 100;
const MAX_WAIT_ATTEMPTS = 50;

/** Google アナリティクスの page_view を、結果ページの ID を [id] に置き換えて 1 回だけ送る */
export function AnalyticsPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams.toString();
  const searchWithPrefix = search ? `?${search}` : "";

  useEffect(() => {
    let attempts = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const send = () => {
      if (!window.gtag) {
        attempts += 1;
        if (attempts < MAX_WAIT_ATTEMPTS) timer = setTimeout(send, WAIT_INTERVAL_MS);
        return;
      }
      sendGaPageView(pathname, searchWithPrefix, window.location.href, window.location.origin, document.referrer);
    };
    send();
    return () => clearTimeout(timer);
  }, [pathname, searchWithPrefix]);

  return null;
}
