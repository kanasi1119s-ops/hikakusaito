# Changelog

## 2027-01-02
- データ: 40件の料金を出典ページで再確認しました（料金の訂正なし）。データ最終更新日を更新しました。

## 2027-01-01
- データ: 11件の料金を出典ページで再確認しました（料金の訂正なし）。
- 文言: 「このサイトについて」の基準時点を2027年1月に更新しました。

## 2026-12-31
- 修正: 年払いの試算が、利用1年未満でも月数分だけになっていた誤りを直しました（1年分を計上）。
- 修正: 利用予定の月数を消して打ち直すと、意図しない数字になる不具合を直しました。
- データ: 39件の料金を出典ページで再確認しました（料金の訂正なし）。

## [Unreleased] - 2026-12-30

### Changed
- 5件の料金を出典ページと再照合し、確認日を更新（数値変更なし）

### Fixed
- 壊れたバックアップを読み込むと、表が空のまま戻せなくなることがある不具合を修正
- ダウンロードするファイル名の日付が、日本の朝9時前は前日になる不具合を修正

## [Unreleased] - 2026-12-29

### Fixed
- 出典ページの表示と照合し、Google AI Plusの月額を$7.99から$4.99に訂正
- Supernormal Teamの年払い、ClickUp Businessの月払いを追加。Warp Buildは料金を「未確認」に変更
- 料金を確認できた65件の確認日を更新

### Added
- 説明書の手順1〜6を実画面でたどるE2Eテスト（`e2e/manual.spec.ts`）と、全手順のスマホ画像

## [Unreleased] - 2026-12-28

### Changed
- 90日超の18件を再確認。12件の料金を「未確認」に変更、Cozeのプラン名をPremium Liteに修正、Course Heroの月払いとPhotomathの年払いを「未確認」に変更
- 説明書にスマホの横並び比較の画像と、用語の言い換えを追加

### Fixed
- 画面テストが「古いデータが実在すること」を前提にしていたため、日付を固定する形に修正

## [Unreleased] - 2026-12-27

### Changed
- 料金と確認日を更新: NightCafe（月$12.49・年$89.91）、Vidu（年$99）、Meta One Core（名称訂正）、Designs.ai（Basic→Go）、Magnific（旧Freepik）、Talkie+、Semrush
- 米ドル料金を確認できず「未確認」に変更: Pitch Plus、Verbit、Blackbox AI Pro（月払い）、Adobe Podcast Premium
- 参考為替レートを161.93円/USD（2026-12-25）に更新

### Removed
- You.com YouPro（公式の料金ページから個人向けプランがなくなったため）

### Fixed
- 全角の括弧や英字を含むプラン名が、キーワード検索で見つからないことがある不具合
- スマホ幅の横並び比較で、ページ全体が横にはみ出す不具合

## [Unreleased] - 2026-12-26

### Added
- xAI「The X Subscription」の4プラン（Plus・Premium・Super・Ultra）

### Changed
- SuperGrok 2件とCursor Proに「（旧プラン）」と表示
- Coda AI → Superhuman Docs、Podcastle → Async の名称と料金を更新。ほか複数の料金と確認日を更新

### Removed
- Tome Pro、Play.ht Creator（サービス終了）

### Fixed
- 年払いを選んでも予算の絞り込みが月払い額で判定されていた不具合

## [Unreleased] - 2026-12-25

### Changed
- Microsoft 365 Premium・Adobe Firefly Standardの年払い料金を追加
- Perplexity Proの年払い、c.ai+とPrezi Premiumの月払いを、公式で確認できないため未確認に変更

### Changed
- CIと毎日の鮮度チェックの判定を `scripts/check-freshness.mjs` に共通化

## [Unreleased] - 2026-12-24

### Changed
- 公式ページで確認できた4件（Fathom Premium、tl;dv Pro、Warp Build、Airtable AI Team）を更新
- Kimiの掲載を旧Andante（既存契約者向け）から現行のGoプランに置き換え

## [Unreleased] - 2026-12-23

### Changed
- 確認日が90日を超えていた料金のうち17件を公式ページで照合し更新（Windsurf→Devin、Grain Starter→Pro、Krisp Pro→Core、ColossyanをProfessionalに差し替え等）
- 月払い料金を公式ページで確認できなかったものは未確認表示に変更（Framer、Artbreeder、monday、Colossyan）
- 説明書の基準日と画面画像を更新

### Removed
- 公式の現行プランにないWritesonic Standard、Rytr Unlimited、v0 Teamの掲載を終了（149→146件）

## [Unreleased] - 2026-12-22

### Changed
- 料金を公式ページで再確認し反映。提供終了5件の掲載を終了
- 90日超のデータに警告を表示

### Fixed
- 壊れた保存データ・共有URL・並べ替え・全角検索・キャッシュ・CI鮮度チェックの不具合

## [Unreleased] - 2026-12-16

### Fixed
- Notion Business（Notion AI込み）の料金を修正: 月払い$24／年払い$20（年額$240）。従来は$20を月払いとして掲載していた
- Adobe Firefly Standard・Canva Pro・ElevenLabs Creator・Grammarly Proを再照合し確認日を更新（数値変更なし）
- 2026-12-15までの日次ブランチ（未mainマージ）のうち最新の `claude/bold-ptolemy-rik6s4` を本ブランチへ統合（Claude表記変更・ChatGPT Pro $500追加）

## [Unreleased] - 2026-12-15

### Added
- ChatGPT Pro（$500ティア）を追加（151→152プラン）。倍率は報道ベースのため要目視確認

### Changed
- Claudeの公式表記変更に追随: Max 5x→「Max」、Max 20x→「Ultra」（Pro比10倍の週間利用量、$200は不変）。`id`は互換性のため据え置き

### Fixed
- 主要10プランの確認日を2026-12-15に更新、為替レートを162.06円/USDに更新（確認日が90日に達する前の鮮度維持）

## [Unreleased] - 2026-12-18

### Added
- ChatGPT Go（$8）とGoogle AI Plus（$7.99）を追加（152→154プラン）
- アフィリエイトリンク用の「PR」表記つき受け皿（`AffiliateLink`、実リンク未設定の間は何も表示されない）を統合

### Fixed
- Google AI Proの年払い額（$199.99）を公式ページで確認し追記、Claude 3プランを公式ページで再確認（数値変更なし）
- Elai.ioのプラン名（Creator）、Gamma Proの年払い（月$18）、InVideo AI Plusの料金（月$60・年払い月$30）、Supernormal（Team $20）を更新
- zodを4.6.7へ更新（本番依存の脆弱性0件）

## [Unreleased] - 2026-10-11

### Fixed
- Claudeの3プランを再確認（数値変更なし）、確認日とデータ最終更新日を更新

## [Unreleased] - 2026-09-28

### Added
- 比較表・横並び比較の会社名の横に、会社名から自動生成した色付きイニシャルバッジを追加し、どの会社のソフトか一覧で見分けやすくした（`src/lib/companyBadge.ts`）。実際の企業ロゴ・商標画像は無断使用を避けるため使用していない（詳細は`docs/legal/CHECKLIST.md`の2026-09-28追記を参照）
- GitHub Pagesをmainへのpushで自動デプロイするよう変更（オーナー承認済み）

## [Unreleased] - 2026-09-27

### Fixed
- 前サイクルの成果（ChatGPT Pro・Google AI Ultraの2段階ティア化、149→151プラン）がmainに未反映のままだったため、本サイクルで統合
- Microsoft 365 Premiumの価格・プラン体系をWebSearchで再確認（数値変更なし、確信度向上のため`checkedAt`を更新）
- 日本円の参考換算に使う為替レートを本日時点の値に更新（158.28→157.19円/USD）

## [Unreleased] - 2026-09-26

### Fixed
- ChatGPT ProおよびGoogle AI Ultraが、2026年に「同一機能・利用量枠違いの2段階ティア」へ変更されていたことが判明したため、それぞれ1プラン→2プランに分割して掲載（149→151プラン）。詳細は`docs/DATA_SOURCES.md`を参照

## [Unreleased] - 2026-09-24

### Added
- 掲載プランを12件から149件に拡大（コーディング支援・画像/動画/音声生成・文章作成/マーケ・議事録/文字起こし・生産性/オフィス統合・デザイン/プレゼン・リサーチ/学習支援の各分野を追加）
- 日本円の参考換算表示、知名度の目安（★）による並べ替え
- お知らせ（ニュース）機能
- Gemini API（Web検索つき）による料金変化の自動検知ワークフロー（`.github/workflows/ai-news-check.yml`）。変化を検知した場合のみプルリクエストを自動作成し、人間の確認を待つ

## [Unreleased] - 2026-09-23

### Added
- 初回MVP公開: AI月額プラン比較サイト（ChatGPT / Claude / Gemini / Perplexity / Grok / Microsoft Copilot、全12プラン）
- 比較表（並べ替え・絞り込み）、横並び比較（最大4件、差分ハイライト）
- 条件試算（月払い/年払い × 利用月数）
- CSVエクスポート（BOM付きUTF-8）、お気に入り・条件のJSONバックアップ/復元
- 比較状態のURL共有
- PWA対応（オフラインでの閲覧に対応するService Worker、マニフェスト）
- ユニットテスト20件（Vitest）、E2Eテスト15件（Playwright）
- 「このサイトについて」「使い方」ページ

## [Unreleased] - 2026-11-25

### Added
- アフィリエイトリンクの受け皿（`src/lib/affiliate.ts`、`AffiliateLink`）を追加。URL未設定の間は何も表示されず、設定すると「PR」表記・`rel="sponsored"`つきで表示される。実リンクは未設定。

### Changed
- WellSaid Labs Maker・Gamma Proの`note`に再確認が必要な旨を追記（数値は公式未確認のため変更せず）
