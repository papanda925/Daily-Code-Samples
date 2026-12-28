# PDFの文字位置を座標で変える｜pdf-lib

空白PDFへ架空の英字を描き、PDF座標系の縦方向を確認する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/pdf-lib-coordinate-lab/ （Pages反映・実ブラウザー未確認）
- [HTML](../../docs/demos/pdf-lib-coordinate-lab/index.html)
- [JavaScript](../../docs/demos/pdf-lib-coordinate-lab/app.js)

## 実行環境
現代的なブラウザー。pdf-lib 1.17.1 を外部CDNから読み込む。ライブラリの実ロードは未確認。ログイン・位置情報・カメラは不要。架空データだけを使用する。ローカル試験ではHTMLとapp.jsを同じ場所に保存し、必要に応じてローカルHTTPサーバーで開く。

## 操作
高さ80でPDFを生成・保存し開く。160に変えて別のPDFを生成し、文字の位置を比べる。

## 期待結果
下端基準でy=160の文字はy=80より上になる。サイズ300×200pt、x=30は固定。

## 仕組み
PDFDocument.createで新規文書、addPageでページを作り、drawTextで座標を指定、saveでバイト列を取得する。Blob URLで保存する。

## 応用
帳票の固定欄へ文字を置く基礎。日本語には対応フォントの埋め込みが必要であり、この例はASCIIだけを使う。

## 切り分け
結果が表示されなければ開発者ツールのNetworkでCDN取得を確認し、Consoleのエラーを読む。組織の通信制限を回避しない。HTMLとapp.jsの配置も確認する。

## 検証・出典
公式資料：https://pdf-lib.js.org/docs/api/classes/pdfdocument
依存URL：https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js
生成時にHTMLの入力ID・コード・説明を静的に照合。実行可能な検査：node --check app.js。Node検査およびブラウザー実行、CDN応答、モバイル、WordPressは未確認。外部通信先に通常の接続情報は伝わるが、教材コードは入力をアップロードしない。依存ライセンスの適用条件は未確認です。利用・再配布前に確認してください。
