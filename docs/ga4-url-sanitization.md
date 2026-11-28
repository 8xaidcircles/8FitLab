# GA4：結果ページ URL の UUID サニタイズと page_view の運用

結果ページ（`/goal-fit/result/<assessmentId>`）の URL は閲覧の鍵になるため、Google アナリティクスには UUID を送らない。アプリ側ではパス中の UUID を `[id]` に置き換え、自動の `page_view` を止めて手動で 1 回だけ送る。自社 DB（`/api/events`）の `assessment_id` は変更しない。

## 人が行う作業

### 1. GA4：拡張計測の履歴ベース page_view をオフにする

1. GA4 → **管理** → **データストリーム** → 対象のウェブストリーム
2. **拡張計測機能** → 「ページビュー」の歯車
3. **ブラウザの履歴イベントに基づくページ変更** をオフにする

SPA での自動二重送信（生 URL の履歴イベント + 手動のサニタイズ済み `page_view`）を止めるため。

### 2. デプロイ後の確認

1. Chrome 拡張機能「Google Analytics Debugger」をオンにする
2. サイトを開き、GA4 の **DebugView** で次を確認する
   - 1 ページの移動につき `page_view` が **1 回**
   - 結果ページの `page_location` が `/goal-fit/result/[id]`（UUID ではない）
3. **注意**：内部トラフィックのフィルタが「有効」だと、運営者のアクセスは DebugView に出ない。携帯回線でフラグを付けていない端末で確認するか、フィルタを一時的に「テスト」にする

### 3. 数日後の確認

GA4 の探索で、ページパスが `/goal-fit/result/` を含み、`[id]` を含まないものが**新しく増えていない**ことを確認する。

### 4. 過去データの削除（任意）

過去の 1 件（例: `/goal-fit/result/4fc055db-…`）はレポートに残る。GA4 の「データ削除リクエスト」で消せるかは、管理画面で確認する（任意）。

### 5. PV 比較の注意

修正後は二重カウントが解消し、PV が減る見込み。修正日を GA4 の注釈に残し、前後の PV を単純に比較しない。

### 6. 自社 DB への影響

Supabase の `events`（`/api/events`）への影響はない。`assessment_id` はこれまでどおり保存される。

## アプリ側の実装概要（参考）

- `src/lib/analytics.ts` … `sanitizeAnalyticsUrl` / `sanitizeReferrer` / `ga4InitScript`
- `src/components/third-party-scripts.tsx` … `gtag("config", …, { send_page_view: false, … })`
- `src/components/analytics-page-view.tsx` + `src/lib/ga-page-view.ts` … 手動 `page_view`（連続二重送信防止）
- `src/lib/track.ts` … 各イベントにサニタイズ済み `page_location` / `page_path` を明示付与
