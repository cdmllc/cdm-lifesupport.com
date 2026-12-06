CDM公式サイト
ドメイン: cdm-lifesupport.com
公開ファイル: TOP・事業・商品・会社・採用等の35ページ＋404.html

新しいページの公開URL
トップページは https://cdm-lifesupport.com/ に統一します。
下層ページには /company や /contact のように内容が分かる短い名前を付け、個別に共有できるようにします。
サイト内リンク、正規URL、サイトマップにはこの表記を使います。.html、/index、/index.html で終わる旧URLは対応する短いURLへ転送します。

更新方法:
本文: scripts/content.mjs / scripts/products.mjs（商品一覧と制作・業務支援の詳細）
共通パーツ: scripts/ui.mjs / scripts/build-site.mjs
スタイル: assets/site.css
操作: assets/site.js
計測: assets/track.js（相談・問い合わせ・LINE・デモのボタンが押された回数をGA4へ送る。入力内容や連絡先は送らない。base/ gate/ front/ meeting/ は各HTMLのheadで直接読み込む）

Node.js（追加パッケージ不要）で実行:
node scripts/build-site.mjs
node scripts/validate-site.mjs
node scripts/check-public-urls.mjs
node --check assets/site.js

生成されたHTMLとsitemap.xmlを、ソースと一緒にコミットしてください。
mainの更新時はGitHub Actionsがサイトを生成し、全公開ページの短いURLと旧URLからの転送を検査してから公開します。新しいページにも同じ規則を適用します。JavaScriptが無効でも本文と通常のリンクは利用できます。
お問い合わせは、確認画面からそのまま送信する方式です（2026-12-06）。受付は ceo@ の Google Apps Script「CDMホームページ お問い合わせ受付」で、内容を ceo@ にメールで届けるだけ（自動返信・保存なし）。受付先のURLは scripts/ui.mjs の contactEndpoint。空にするとメールアプリ方式に戻る。送れなかったときは画面でメールアプリ・公式LINEを案内する。

掲載情報の確認事項:
資本金、従業員数、顧客名、実績数値、認証・資格は未確認のため掲載していません。
求人の報酬・稼働例は既存の公開情報を継承し、最終条件は面談で提示する旨を明記しています。
CRM画像はデモ表示です。契約仕様や実績ではなく、機能・利用・保守条件は個別の提案で確認します。
2026-12-06の本人指示で、サイトには金額を載せません（料金は商談で伝える。採用ページの報酬例を除く）。金額が混ざると node scripts/validate-site.mjs
node scripts/check-public-urls.mjs が止めます。商品の料金の控えは scripts/products.mjs の price / tax（表示はしない）。CDM BASEの申込み画面 base/apply/ はサイト内からリンクせず、商談後に案内します。
以下は2026-10-04時点の記載：商品・料金は2026-10-04のユーザー確認に基づく公式サイト上の条件です。全商品から公式サイトのお問い合わせへ進めます。CRMは外販環境の受入検証中であり、購入前相談が必須です。

GitHub Pagesで公開する場合:
1. GitHubで公開リポジトリを作成
2. index.htmlをアップロード
3. Settings → Pages で GitHub Actions を選び、.github/workflows/pages.yml の検査を通して公開
4. Custom domainに cdm-lifesupport.com を設定
5. ドメイン管理会社のDNSでGitHub Pagesの指定レコードを設定

※DNSの値はGitHubの現在のPages画面に表示されるものを使用してください。
