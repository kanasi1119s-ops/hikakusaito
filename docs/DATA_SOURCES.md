# データ出典一覧（DATA_SOURCES.md）

最終更新: 2027-01-02 / 対象: `src/data/plans.json`（147件）

## 確認方法
- 2027-01-02: 出典ページをブラウザで開き、40件の掲載料金を表示と照合しました（147件の約27%、料金の不一致0件）。月払いの切り替え表示も操作しました。月換算や年額合計の一部は計算値です。機能の有無は対象外です。
- 2027-01-02: Speechify Premium・Grammarly Pro・Uizard Pro・Simplified Pro は、月払いの金額がページに表示されず確認できませんでした（値と確認日は変えていません）。
- 2027-01-01: 出典ページの本文を取得し、11件の料金と照合しました（不一致0件）。対象はElevenLabs Creator、Copy.ai、Simplified Pro、Avoma、CapCut Pro、Replit Core、Kimi Go、ChatGPT Pro（3ティア）、Perplexity Max。対象の一部は開けないか、月払い・年払いの区別がつかず、確認日を変えていません。
- 2026-12-31: 出典ページをブラウザで開き、月払いの切り替えも操作して料金と前後の文を照合しました。39件の確認日を更新しました（147件の約27%）。料金の数値の訂正はありません。機能の有無は対象外です。
- 2026-12-31: 出典ページ137件のうち、エラーや拒否、料金の表示なしで照合できないものがありました。Avoma・Framer・ClickUp・InVideo Plus・Perplexity Proは、月払いか年払いの意味が確定できず確認日を変えていません。
- 2026-12-30: 出典ページをブラウザで開いて料金の表示を再照合し、5件（GitHub Copilot Pro、Krea Basic、InVideo Plus、Microsoft 365 Premium、Perplexity Pro）の確認日を更新しました。料金の数値は変えていません。Perplexity Proは料金ページではなく公式ブログが根拠です。Krea Basicの年払い表示の食い違いは解消していました。
- 2026-12-30: Kimi Goの公式ページは、この環境からは人民元（¥49/月・年払い月¥39）の表示のみで、掲載のドル額は確認できませんでした（値と確認日は変えていません）。
- 2026-12-29: 出典137ページのうち101ページを開けたため、ブラウザ（Playwright）で表示した本文と掲載料金を照合しました。料金の項目がすべて表示で確認できた65件の確認日を更新しました（米国向けの表示）。一部の項目しか表示されないプランは、確認日を変えていません。
- 2026-12-29の訂正: Google AI Plus 月額 $7.99→$4.99、Supernormal Team 年払い（月換算）$18・年$216を追加、ClickUp Business 月払い$25を追加、Warp Build は公式料金ページから掲載が消えたため「未確認」に変更。
- 2026-12-29の未解決: Krea Basic の年払いは、同じページ内の表示（月$5.25と「年$48お得」）が一致しません。
- 2026-12-28: 確認日が90日を超えていた18件を再確認し、全件の確認日を更新しました。12件は公式情報で現在の料金を確定できず「未確認」にしました（以前の値は各行の `note` に記録）。Coze（プラン名をPremium Liteに修正）・Boomy・Course Hero（年払いのみ）・Photomath（月払いのみ）は公式ドメインの検索表示、Qwen・豆包は発表を伝える報道の検索表示が根拠です（公式ページは未確認）。ページ本文はどれも取得できていません。
- 2026-12-28の時点で、確認日が90日を超えるプランは0件です。これは全料金が確認できたという意味ではありません。
- 2026-12-27: 確認日が90日を超えていた30件を再確認しました。11件を更新し（内訳は変更履歴を参照。うち4件は料金を「未確認」にしました）、You.com YouPro は掲載を終了しました。残る18件は公式情報で確認できず、値と確認日を変えていません: SuperGrok、SuperGrok Heavy、Qwen Chat、豆包、智譜清言、Coze、訊飛星火、Fotor Pro、Clipdrop Pro、Voicemod Pro、Boomy、Copysmith、INK、Scholarcy、Course Hero、Photomath Plus、StudyFetch、Brainly Plus。
- 2026-12-27に食い違いが見つかったが未反映の点: Fotorの公式ページの検索表示は月$8.99・年$39.99で、掲載値（月$12.99・年$107.88）と異なります。表示が古い可能性があるため変えていません。
- 2026-12-27の掲載終了の根拠: you.com/pricing の本文は開発者向けAPIのみで、公式サポート記事（検索結果の表示）は、チャット契約をやめると再契約できないとしています。
- 2026-12-26: 主に公式ドメインに限定した検索結果の表示で確認しました（ページ本文の直接取得ではありません）。多くの公式サイトは通信先の制限やHTTP 403で取得できません。
- 2026-12-26の抜き取り照合: 変更・追加分のうち5件（The X Subscriptionの4件は別の検索で再照合、QuillBotは公式FAQの本文を取得）。不一致0件でした。全件の2割の照合は今回行っていません。
- 2026-12-26の掲載終了: Tome Pro（スライド機能が2025-04-30に終了）とPlay.ht Creator（2025-12-31にサービス終了）。根拠は公式の案内ではなく、内容が一致する複数の第三者情報です。
- 2026-12-26: D-IDは公式ブログの「有料プランの最低額」をLiteの料金と判断しています。
- 2026-12-25: 確認日が2026年9月の53件とMicrosoft 365 Premiumの計54件を公式ページで再確認しました。更新できたのは4件（Microsoft 365 Premium、Perplexity Pro、c.ai+、Prezi Premium）です。50件は確認できず、確認日を変えていません（通信先の制限、HTTP 403、料金の記載なしなど）。
- 2026-12-25の抜き取り照合: 10月以降に確認した92件から30件を照合し、一致25件・食い違い1件（Adobe Firefly Standardの年払い掲載漏れ、修正済み）・照合できず4件でした。
- 2026-12-24: 90日を超えていた58件を再度対象にし、5件を更新しました（Kimiは旧AndanteをGoに置き換え）。残る53件は確認できていません。多くは通信先の制限（cursor.com、zoom.us、play.htなど）、ボット対策（HTTP 403）、ドル建て料金が表示されないことが理由です。
- 2026-12-24の照合: 更新した5件のうち4件（Kimi、Fathom、tl;dv、Warp）の料金を、取得した公式ページの本文と2回目の突き合わせで確認しました。不一致は0件でした。
- 2026-12-23: 確認日が90日を超えていた78件を対象に、公式ページをブラウザ（Playwright）で開いて照合しました。17件を更新し、3件は掲載を終了しました。残る58件は確認できていません（接続制限・表示不可・ドル建て料金の記載なしなど）。
- 掲載終了の根拠: Writesonic Standard と Rytr Unlimited は公式料金ページのプラン構成から消えています。v0 の Team は公式ブログ（vercel.com/blog/updated-v0-pricing）で新規向けプラン一覧にありません。
- 2026-12-22は、各社の公式ページをWebFetch（ページ本文を要約モデル経由で抽出する取得手段）で確認しました。他の比較サイトは根拠にしていません。
- 53件を確認日2026-12-22に更新しました。料金だけの確認で、機能の○×は以前の内容のままです。
- 58件は確認日が2026年9月のままで、画面に「要再確認（90日超）」と表示されます（表示は確認日からの日数で自動的に切り替わります）。
- 以前のサイクルで二次情報（検索結果）を根拠にした値が残っています。各行の `note` を参照してください。
- 抜き取り再確認: 12件（claude.com、OpenAI Sora、Mem、Synthesia、Jasper、Frase、Ideogram、Pieces、Elicit、Simplified、Sonix、LALAL.AI）。不一致は0件でした。
- 掲載終了（公式の案内あり）: OpenAI Sora、Mem、Replika Pro、Refact（クラウド版）、Amazon Q Developer Pro。Amazon Qは告知ページの題名のみ取得できました。

## プランごとの出典
| プラン | 月払い | 年払い(月換算) | 出典URL | 確認日 |
|---|---|---|---|---|
| ChatGPT Plus | $20 | — | https://openai.com/chatgpt/pricing/ | 2026-12-15 |
| ChatGPT Pro（$100ティア） | $100 | — | https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers | 2027-01-01 |
| ChatGPT Pro（$200ティア） | $200 | — | https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers | 2027-01-01 |
| ChatGPT Pro（$500ティア） | $500 | — | https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers | 2027-01-01 |
| Claude Pro | $20 | $17 | https://claude.com/pricing | 2027-01-02 |
| Claude Max | $100 | — | https://claude.com/pricing | 2026-12-31 |
| Claude Ultra | $200 | — | https://claude.com/pricing | 2026-12-31 |
| Gemini Google AI Pro | $19.99 | $16.67 | https://one.google.com/about/google-ai-plans/ | 2027-01-02 |
| Gemini Google AI Ultra（$99.99ティア） | $99.99 | — | https://one.google.com/about/google-ai-plans/ | 2027-01-02 |
| Gemini Google AI Ultra（$199.99ティア） | $199.99 | — | https://gemini.google/subscriptions/ | 2026-12-31 |
| Perplexity Pro | $20 | — | https://www.perplexity.ai/hub/blog/ai-costs | 2026-12-30 |
| Perplexity Max | $200 | $166.67 | https://www.perplexity.ai/help-center/en/articles/11680686-perplexity-max | 2027-01-01 |
| Grok（The X Subscription） Plus | $8 | $6.67 | https://docs.grok.com/x-subscription/pricing | 2026-12-26 |
| Grok（The X Subscription） Premium | $30 | $25 | https://docs.grok.com/x-subscription/pricing | 2026-12-26 |
| Grok（The X Subscription） Super | $100 | $83.33 | https://docs.grok.com/x-subscription/pricing | 2026-12-26 |
| Grok（The X Subscription） Ultra | $200 | $166.67 | https://docs.grok.com/x-subscription/pricing | 2026-12-26 |
| Grok SuperGrok（旧プラン） | — | — | https://x.ai/pricing | 2026-12-28 |
| Grok SuperGrok Heavy（旧プラン） | — | — | https://x.ai/pricing | 2026-12-28 |
| Microsoft Copilot Microsoft 365 Premium | $19.99 | $16.67 | https://www.microsoft.com/en-us/microsoft-365/buy/compare-all-microsoft-365-products | 2027-01-02 |
| Mistral Vibe（旧Le Chat） Pro | $14.99 | — | https://mistral.ai/products/le-chat | 2026-12-31 |
| Poe Premium | — | $16.67 | https://poe.com/subscription_plans | 2027-01-02 |
| Character.AI c.ai+ | — | $7.92 | https://character.ai/subscribe | 2027-01-02 |
| Qwen Chat（通義千問） 高級会員（Premium） | $2.68 | $2.35 | https://news.qq.com/rain/a/20260811A0AGMH00 | 2026-12-28 |
| Kimi Go | $6.9 | $5.49 | https://www.kimi.com/en/help/membership/membership-pricing | 2027-01-01 |
| 豆包（Doubao） 標準版（連続包月） | $9.58 | $8.08 | https://m.thepaper.cn/newsDetail_forward_33441793 | 2026-12-28 |
| 智譜清言（ChatGLM） 基礎会員 | — | — | https://zhujiao.chatglm.cn/ | 2026-12-28 |
| Coze Premium Lite | $9 | — | https://www.coze.com/premium | 2026-12-28 |
| Meta AI Meta One Core | $7.99 | — | https://about.fb.com/news/2026/09/introducing-meta-one-subscription-service-more-features-ai/ | 2026-12-27 |
| 訊飛星火（iFlytek Spark） 星火VIP（連続包月） | — | — | https://xinghuo.xfyun.cn/ | 2026-12-28 |
| Talkie Talkie+ | $9.99 | — | https://www.talkie-ai.com/ | 2026-12-27 |
| Chai Pro | — | $13.33 | https://www.chai-ai.com/faq | 2027-01-02 |
| Cursor Pro（旧プラン） | $20 | — | https://cursor.com/help/account-and-billing/pricing | 2026-12-26 |
| GitHub Copilot Pro | $10 | — | https://github.com/features/copilot/plans | 2027-01-02 |
| Devin（旧Windsurf） Pro | $20 | — | https://windsurf.com/pricing | 2026-12-31 |
| Replit Core | — | $18 | https://replit.com/pricing | 2027-01-01 |
| JetBrains AI Assistant AI Pro（個人向け） | $10 | $8.33 | https://www.jetbrains.com/ai-ides/buy/ | 2027-01-02 |
| Warp（AIターミナル） Build | — | — | https://www.warp.dev/pricing | 2026-12-29 |
| Bolt.new Pro | $25 | — | https://bolt.new/pricing | 2026-12-31 |
| Lovable Pro | $25 | — | https://lovable.dev/pricing | 2026-12-31 |
| Devin Pro | $20 | — | https://devin.ai/pricing | 2027-01-02 |
| Blackbox AI Pro | — | — | https://www.blackbox.ai/pricing | 2026-12-27 |
| Pieces for Developers Pro | $18.99 | — | https://pieces.app/pricing | 2026-12-31 |
| Midjourney Standard | $30 | $24 | https://www.midjourney.com/pricing | 2026-12-31 |
| Adobe Firefly Standard | $9.99 | $7 | https://www.adobe.com/products/firefly/plans.html | 2026-12-25 |
| Ideogram Plus | $20 | $16 | https://ideogram.ai/pricing | 2027-01-02 |
| Leonardo AI Premium | $30 | $24 | https://leonardo.ai/pricing | 2026-12-26 |
| Recraft Pro | $20 | $16 | https://www.recraft.ai/docs/plans-and-billing/paid-plans | 2027-01-02 |
| Magnific（旧Freepik）AI Suite Premium | $20 | $14.5 | https://www.magnific.com/pricing | 2026-12-27 |
| NightCafe Creator AI Hobbyist | $12.49 | $7.49 | https://help.nightcafe.studio/portal/en/kb/articles/nightcafe-pro-plans | 2026-12-27 |
| Playground AI Pro | $15 | $12 | https://playgroundai.com/design/pricing | 2027-01-02 |
| Canva Pro | $18 | $15 | https://www.canva.com/pricing/ | 2026-12-16 |
| Fotor Pro | — | — | https://www.fotor.com/pricing/ | 2026-12-28 |
| Clipdrop Pro | — | — | https://clipdrop.co/pricing | 2026-12-28 |
| Artbreeder Starter | — | $7.49 | https://www.artbreeder.com/pricing | 2026-12-31 |
| PhotoRoom Pro | $12.99 | $7.5 | https://www.photoroom.com/blog/photoroom-vs-picsart | 2027-01-02 |
| Krea AI Basic | $9 | $5 | https://www.krea.ai/pricing | 2027-01-02 |
| Runway Standard | $15 | $12 | https://runway.com/pricing | 2026-12-26 |
| Pika Starter | $10 | $8 | https://pika.art/pricing | 2026-12-31 |
| Luma AI (Dream Machine) Plus | $30 | $25 | https://lumalabs.ai/pricing | 2027-01-02 |
| HeyGen Creator | $29 | $24 | https://www.heygen.com/pricing | 2026-12-31 |
| Synthesia Starter | $19 | $14 | https://www.synthesia.io/pricing | 2027-01-02 |
| Kling AI Standard | $10 | — | https://kling.ai/app/membership/membership-plan | 2026-12-26 |
| Descript Creator | $35 | $24 | https://www.descript.com/pricing | 2026-12-31 |
| InVideo AI Plus | $60 | $30 | https://invideo.io/pricing/ | 2027-01-02 |
| Elai.io Creator | $29 | $23 | https://elai.io/pricing | 2026-12-31 |
| D-ID Lite | $5.9 | $4.7 | https://www.d-id.com/blog/best-ai-avatar-generators/ | 2026-12-31 |
| Colossyan Professional | — | $59 | https://www.colossyan.com/pricing/ | 2026-12-31 |
| Vidu Standard | $10 | $8.25 | https://www.vidu.com/pricing | 2026-12-27 |
| CapCut Pro Pro | $19.99 | $15 | https://www.capcut.com/pricing | 2027-01-01 |
| ElevenLabs Creator | $22 | $18.33 | https://elevenlabs.io/pricing | 2027-01-01 |
| Suno Pro | $10 | $8 | https://suno.com/pricing | 2027-01-02 |
| Udio Standard | $10 | $8 | https://www.udio.com/pricing | 2026-12-31 |
| Murf AI Creator | $29 | $19 | https://murf.ai/pricing | 2027-01-02 |
| Speechify Premium | $29 | $11.58 | https://speechify.com/pricing | 2026-12-22 |
| WellSaid Labs Maker | — | — | https://wellsaidlabs.com/pricing | 2026-12-26 |
| LOVO AI Basic | — | $24 | https://lovo.ai/pricing | 2026-12-26 |
| Async（旧Podcastle） Essentials | $19.99 | $11.99 | https://help.async.com/en/articles/6535067-how-does-async-creator-pricing-work | 2026-12-26 |
| Adobe Podcast Premium | — | — | https://podcast.adobe.com/en/plans | 2026-12-27 |
| Voicemod Pro | — | — | https://www.voicemod.net/pricing/ | 2026-12-28 |
| LALAL.AI Pro | — | $15 | https://www.lalal.ai/pricing/ | 2026-12-31 |
| Boomy Creator | $9.99 | — | https://boomy.com/pricing | 2026-12-28 |
| Jasper Pro | $69 | $59 | https://www.jasper.ai/pricing | 2026-12-31 |
| Copy.ai Chat | $29 | $24 | https://www.copy.ai/pricing | 2027-01-01 |
| Sudowrite Professional | $29 | $22 | https://docs.sudowrite.com/plans--account/wBnmhtSyMcWtk2BLzifGkz/what-plans-are-available/9gCe9ug7WX7SasXWeh3rcV | 2027-01-02 |
| Grammarly Pro(旧Premium) | $30 | $12 | https://www.grammarly.com/plans | 2026-12-16 |
| QuillBot Premium | $19.95 | $8.33 | https://quillbot.com/blog/frequently-asked-questions/how-much-is-quillbot-premium/ | 2027-01-02 |
| Surfer SEO Standard | $119 | $99 | https://surfer.ai/pricing/ | 2026-12-26 |
| Frase Starter | $69 | $55 | https://www.frase.io/pricing/ | 2026-12-31 |
| Anyword Starter | $49 | $39 | https://www.anyword.com/pricing | 2026-12-31 |
| Wordtune Unlimited | $19.99 | $9.99 | https://www.wordtune.com/plans | 2027-01-02 |
| ContentShake AI 標準プラン(アドオン) | $60 | — | https://www.semrush.com/contentshake/pricing/ | 2026-12-27 |
| Simplified Pro | $29 | $19 | https://simplified.com/pricing | 2027-01-01 |
| Copysmith Starter | — | — | https://www.copysmith.ai/pricing | 2026-12-28 |
| INK Editor Professional | — | — | https://inkforall.com/pricing/ | 2026-12-28 |
| Otter.ai Pro | $16.99 | $8.33 | https://otter.ai/pricing | 2026-12-31 |
| Notta Pro | — | $8.17 | https://www.notta.ai/en/pricing | 2027-01-02 |
| Fireflies.ai Pro | $18 | $10 | https://fireflies.ai/blog/fireflies-pricing-which-plan-is-right-for-you | 2026-12-31 |
| Fathom Premium | $20 | $16 | https://www.fathom.ai/pricing | 2026-12-31 |
| Grain Pro | $19 | $15 | https://grain.com/pricing | 2026-12-31 |
| tl;dv Pro | $29 | $18 | https://tldv.io/app/pricing/ | 2026-12-24 |
| Rev Essentials | $29.99 | $25.49 | https://www.rev.com/pricing | 2027-01-02 |
| Sonix Core | $25 | $20.83 | https://sonix.ai/pricing | 2026-12-31 |
| Trint Pro | — | $79 | https://app.trint.com/plans | 2026-12-26 |
| Verbit Self-Service | — | — | https://verbit.ai/pricing-package/ | 2026-12-27 |
| Krisp Core | $16 | $8 | https://krisp.ai/pricing/ | 2027-01-02 |
| Avoma Startup | $29 | $19 | https://www.avoma.com/pricing | 2027-01-01 |
| MeetGeek Pro | $15.99 | $9.99 | https://meetgeek.ai/pricing | 2027-01-02 |
| Supernormal Team | $20 | $18 | https://www.supernormal.com/pricing | 2026-12-29 |
| Notion AI Business（Notion AI込み） | $24 | $20 | https://www.notion.com/pricing | 2027-01-02 |
| Zoom AI Companion AI Companion Standalone | $10 | — | https://news.zoom.com/zoom-launches-ai-companion-3-0/ | 2026-12-26 |
| Slack AI Business+ | $18 | $15 | https://slack.com/pricing | 2026-12-31 |
| ClickUp AI (ClickUp Brain) Business（Brain込み） | $25 | $17 | https://clickup.com/pricing | 2027-01-02 |
| Superhuman Docs（旧Coda AI） Business（旧Team） | $40 | $33 | https://superhuman.com/plans/docs | 2026-12-26 |
| Asana Intelligence Advanced（Asana Intelligence搭載） | $30.49 | $24.99 | https://asana.com/pricing | 2027-01-02 |
| Reclaim AI Business | $18 | $15 | https://reclaim.ai/pricing | 2026-12-31 |
| Motion Pro AI | $29 | $19 | https://www.usemotion.com/pricing | 2026-12-23 |
| Todoist AI Assist Pro | $7 | $5 | https://www.todoist.com/pricing | 2026-12-31 |
| Airtable AI Team | — | $20 | https://airtable.com/pricing | 2027-01-02 |
| monday AI Pro | — | $19 | https://monday.com/pricing | 2026-12-31 |
| Miro AI Starter | $10 | $8 | https://miro.com/process-mapping/ | 2026-12-31 |
| Gamma Pro | $25 | $18 | https://gamma.app/pricing | 2026-12-18 |
| Beautiful.ai Pro | — | $14.5 | https://www.beautiful.ai/pricing | 2027-01-02 |
| Framer Pro | — | $30 | https://www.framer.com/pricing/ | 2027-01-02 |
| Pitch Plus | — | — | https://pitch.com/pricing | 2026-12-27 |
| Prezi Premium | — | — | https://prezi.com/blog/ai-presentation-maker-plans-and-costs-2026/ | 2026-12-25 |
| Designs.ai Go | — | $9.9 | https://designs.ai/en/pricing | 2026-12-27 |
| Looka Brand Kit（年払いのみ） | — | $8 | https://looka.com/pricing/ | 2026-12-26 |
| Uizard Pro | $19 | $12 | https://uizard.io/pricing/ | 2026-12-23 |
| Visme Business | — | $24.75 | https://www.visme.co/pricing/ | 2027-01-02 |
| SlidesAI Pro | $12 | $10 | https://www.slidesai.io/ai-info | 2026-12-31 |
| Plus AI Basic | $15 | $10 | https://plusai.com/pricing/ | 2027-01-02 |
| Elicit Pro | — | $49 | https://elicit.com/pricing | 2027-01-02 |
| Consensus Pro | $20 | $12 | https://help.consensus.app/en/articles/10087865-subscription-plans | 2026-12-26 |
| Genspark Plus | $24.99 | $19.99 | https://www.genspark.ai/helpcenter/membership-plans | 2026-12-31 |
| SciSpace Premium | $20 | $12 | https://scispace.com/typeset-pricing/ | 2026-12-29 |
| Scholarcy Personal(有料個人プラン) | — | — | https://www.scholarcy.com/pricing | 2026-12-28 |
| Khanmigo Learner/Parent | $4 | $3.67 | https://www.khanmigo.ai/pricing | 2027-01-02 |
| Quizlet Quizlet Plus | — | $2.99 | https://quizlet.com/upgrade | 2026-12-26 |
| Course Hero Premier | — | $9.95 | https://www.coursehero.com/ | 2026-12-28 |
| Chegg Study Pack | $19.95 | $9.95 | https://www.chegg.com/study-pack | 2026-12-26 |
| Wolfram\|Alpha Pro Pro | $9.99 | $5 | https://www.wolframalpha.com/pro/pricing | 2027-01-02 |
| Photomath Photomath Plus | $9.99 | — | https://photomath.com/ | 2026-12-28 |
| StudyFetch Premium | — | — | https://studyfetch.com/pricing | 2026-12-28 |
| Coursera Plus(Coach機能) Coursera Plus(月払い) | $59 | $33.25 | https://www.coursera.org/courseraplus | 2027-01-02 |
| Brainly Brainly Plus | — | — | https://brainly.com/plus/ | 2026-12-28 |
| ChatGPT Go | $8 | — | https://openai.com/index/introducing-chatgpt-go | 2026-12-18 |
| Gemini Google AI Plus | $4.99 | — | https://one.google.com/about/google-ai-plans/ | 2027-01-02 |
