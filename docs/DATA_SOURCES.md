# データ出典一覧（DATA_SOURCES.md）

作成日: 2026-09-23 / 最終更新: 2026-09-27（Microsoft 365 Premiumの再確認、為替レート更新） / 対象: `src/data/plans.json`

## 出典の調査方法について（重要な制約）

本サイクルの作業環境では、ネットワークの出口制限（egress proxy）により `chatgpt.com` / `openai.com` / `one.google.com` / `gemini.google` / `x.ai` / `www.perplexity.ai` 等、多くの公式ドメインへの直接アクセスができませんでした。直接アクセスできたのは `claude.com` のみです。

そのため、直接アクセスできなかったサービスについては、検索エンジン経由で「公式サイトの内容を要約・引用している複数の二次情報源（2026年9月時点の記事）」を突き合わせて確認する方法を取りました。価格.comのような比較サイトや口コミサイトの独自評価・ランキングは参照していません。**この方法は本来の運用指示書が定める「公式一次情報からの直接確認」を完全には満たしていないため、公開前に必ず各社公式ページでの目視確認をお願いします。**

## プランごとの出典

| # | プラン | 出典URL | 確認日 | 確認方法 |
|---|---|---|---|---|
| 1 | ChatGPT Plus | https://openai.com/chatgpt/pricing/ | 2026-09-23 | 検索エンジン経由（直接アクセス不可） |
| 2a | ChatGPT Pro（$100ティア） | https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers | 2026-09-26 | 検索エンジン経由（直接アクセス不可）。2026年4月新設の中間ティアを新規追加 |
| 2b | ChatGPT Pro（$200ティア） | https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers | 2026-09-26 | 検索エンジン経由（直接アクセス不可）。前回サイクルで要確認としていた$100〜$200のばらつきを、2段階ティアとして解消 |
| 3 | Claude Pro | https://claude.com/pricing | 2026-09-23 | 公式サイト直接取得 |
| 4 | Claude Max（旧称Max 5x） | https://claude.com/pricing | 2026-09-23 | 公式サイト直接取得 |
| 5 | Claude Ultra（旧称Max 20x） | https://claude.com/pricing | 2026-09-23 | 公式サイト直接取得＋検索エンジンでダブルチェック |
| 6 | Google AI Pro (Gemini) | https://one.google.com/about/google-ai-plans/ | 2026-09-23 | 検索エンジン経由（直接アクセス不可） |
| 7a | Google AI Ultra（$99.99ティア） | https://gemini.google/subscriptions/ | 2026-09-26 | 検索エンジン経由（直接アクセス不可）。2026年のGoogle I/Oで新設された下位ティア |
| 7b | Google AI Ultra（$199.99ティア） | https://gemini.google/subscriptions/ | 2026-09-26 | 検索エンジン経由（直接アクセス不可）。前回$250→$199.99への改定を「要確認」としていたが、2段階ティア化として確定 |
| 8 | Perplexity Pro | https://www.perplexity.ai/pricing | 2026-09-23 | 検索エンジン経由（直接アクセス不可） |
| 9 | Perplexity Max | https://www.perplexity.ai/pricing | 2026-09-23 | 検索エンジン経由（直接アクセス不可）＋ダブルチェック |
| 10 | SuperGrok | https://x.ai/pricing | 2026-09-23 | 検索エンジン経由（直接アクセス不可）＋ダブルチェック |
| 11 | SuperGrok Heavy | https://x.ai/pricing | 2026-09-23 | 検索エンジン経由（直接アクセス不可） |
| 12 | Microsoft 365 Premium (Copilot) | https://www.microsoft.com/en-us/microsoft-365/premium | 2026-09-27 | 検索エンジン経由（直接アクセス不可）。2026-09-27に複数の独立した二次情報源で$19.99/月・単体Copilot Proプラン終了を再確認（数値変更なし） |

## ダブルチェック結果

運用指示書に従い、ランダムに全12件中3件（25%）を、当初とは異なる検索クエリで再照合しました。

| プラン | 再照合した項目 | 結果 |
|---|---|---|
| SuperGrok | 月額$30・年額$300 | 一致（誤りなし） |
| Claude Max 20x | 月額$200 | 一致（誤りなし。一部の自動要約ツールがMax 5xと同額と誤表示する不具合を検出したが、複数の検索結果で$200であることを確認済み） |
| Perplexity Max | 月額$200・年額$2000 | 一致（誤りなし） |

ダブルチェックで発見した誤り: **0件**。ただし上記の通り、直接アクセスできなかった9プランについては一次情報への直接アクセスができていないため、公開前の最終確認を強く推奨します。

## 未確認（null）のデータ項目

以下は「公式情報で確認できず」として `null` のまま掲載しています（推測での穴埋めはしていません）。

- Google AI Pro / Google AI Ultra の `agentFeature`（自動操作エージェント機能の有無）
- Perplexity Pro / Perplexity Max の `videoGeneration`（動画生成機能の有無）
- SuperGrok / SuperGrok Heavy の `agentFeature`
- Microsoft 365 Premium の `deepResearch`・`videoGeneration`
- 年払い料金が確認できなかったプラン（ChatGPT Plus/Pro、Google AI Pro/Ultra、Claude Max 5x/20x、Microsoft 365 Premium）の `priceAnnualMonthlyUsd` / `priceAnnualTotalUsd`

## 追加した137プラン（2026-09-23、コーディング支援・画像生成・動画生成・音声音楽生成・文章作成/マーケ・議事録/文字起こし・生産性/オフィス統合・デザイン/プレゼン・リサーチ/学習支援・汎用AIチャット追加分）

12プランのMVP公開後、ユーザーからの依頼により掲載対象を10分野・約140件規模に拡大しました。各分野ごとに個別の調査担当（AIエージェント）が、WebSearch経由で公式サイトの料金ページ情報を複数の第三者情報源と突き合わせて確認する方法で調査しています（この環境では引き続き多くの公式ドメインへ直接アクセスできないため）。

- 個々のプランの出典URL・確認日・確認方法の詳細は、要約表ではなく **`src/data/plans.json` の各レコードの `sourceUrl` / `checkedAt` / `note` フィールドを正としています**（149件を本ドキュメントの表に手動転記すると更新のたびに二重管理になり誤りの元となるため）。
- 価格が公式に確認できなかった候補（買収・サービス終了・エンタープライズ限定化など）は掲載を見送り、各調査エージェントの報告に理由を残しています。除外理由の詳細はセッションログを参照してください。
- 中国発サービス（Qwen Chat、Kimi、豆包/Doubao、智譜清言/ChatGLM、訊飛星火/iFlytek Spark）は人民元建て価格を1USD≈7.1CNY（2026年9月時点の目安レート）でUSD換算しています。
- `note` フィールドに「情報源間で金額表記にばらつきがあった」旨の記載があるプランは、特に公開前の再確認を推奨します。

**公開前の最終確認を特に推奨するプラン（情報源間で数値のばらつきが大きかったもの）**: Play.ht（$19〜$39）、WellSaid Labs、LOVO AI、InVideo AI、Kling AI、Elai.io、Voicemod、Gamma、Tome、Prezi、Pitch、Consensus、Supernormal、v0 by Vercel（個人向け低価格プランが廃止されTeamのみ）、Clipdrop（通貨表記に差異）。

## データ更新履歴

| 日付 | 内容 |
|---|---|
| 2026-09-23 | 初版作成（12プラン） |
| 2026-09-23 | 10分野を追加し149プランに拡大。日本円の参考換算・知名度の目安（★）を追加 |
| 2026-09-26 | 前回サイクルで「要再確認」としていたChatGPT Pro（$100〜$200のばらつき）とGoogle AI Ultra（価格改定情報）について、WebSearchで複数の独立した二次情報源（ニュース記事・各社公式ヘルプ/購読ページのURL）を突き合わせて再調査。両サービスとも2026年に「同一機能・利用量枠違いの2段階ティア」へ変更されていたことが判明したため、それぞれ1プラン→2プランに分割して掲載（149→151プラン）。公式ドメインへの直接アクセスは環境のネットワーク制限により本サイクルも不可だったため、引き続き公開前の公式ページ目視確認を推奨。残り147プランについては、確認日（2026-09-23）が90日以内であり緊急の更新期限には該当しないため、本サイクルでの全件再調査は見送った（次回以降のサイクルで優先度の高いものから順次実施）。 |
| 2026-09-27 | 前サイクルの成果（149→151プラン化）がmainに未反映のままブランチに残っていたため本サイクルで統合。加えてMicrosoft 365 Premium（要再確認フラグ）をWebSearchで再確認し数値変更なしを確認、為替レート参考値を更新（158.28→157.19円/USD、確認日2026-09-27）。全151プランの`checkedAt`が90日を超えていないことをスクリプトで確認済み。残る大部分のプランについては、優先度の高いもの（`note`欄で「情報源間でばらつきがあった」と記載のあるプラン）から順次、次サイクル以降で再確認を継続する。 |
| 2026-10-11 | Claude Pro/Max 5x/Max 20x（$20/$100/$200）を二次情報源で再照合し数値変更なしを確認、確認日を更新。公式サイトは環境のネットワーク制限で直接アクセス不可のため、公開前の目視確認は引き続き必要。 |
| 2026-12-15 | データ更新サイクル。Claude 3プランを公式サイトで直接再確認（Max 20xは公式表記が「Ultra」・Pro比10倍週間利用量・確認済みアカウントは5時間制限なしに変更、価格$200は不変。Max 5xは「Max」表記）。ChatGPT Proに$500ティアが追加されていると二次情報源が報じているため新規掲載（152プラン、倍率は報道ベースで要目視確認）。ChatGPT Plus/Pro、Google AI Pro/Ultra、GitHub Copilot Pro、Midjourney Standardは二次情報源で価格変更なしを確認。為替を162.06円/USDに更新。Canva Proは情報源間で月額$18と$15のばらつきがあり未更新（要確認）。 |

| 2026-12-18 | 公式ページへ直接アクセスできた claude.com/pricing（Pro $20/$17年払い、Max $100、Ultra $200）と one.google.com（AI Pro $19.99・年払い$199.99、Ultra $99.99月払いのみ）を確認。ChatGPT Go・Google AI Plusを追加（154プラン）。要再確認フラグのあったElai.io・Gamma・InVideo AI・Supernormalを更新、Play.ht・LOVO AI・Tome・Prezi・SuperGrok等は情報源が食い違うため数値を変えず`note`に注記。残る約130プランの確認日は2026-09-23のまま（2026-12-22に90日を超える）。 |
