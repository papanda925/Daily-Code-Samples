# バーコードの線の太さを比較する｜JsBarcode

架空の管理番号をCODE128に変換し、線幅による全体幅の違いを観察する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/jsbarcode-width-lab/ （Pages反映・実ブラウザー未確認）
- [HTML](../../docs/demos/jsbarcode-width-lab/index.html)
- [JavaScript](../../docs/demos/jsbarcode-width-lab/app.js)

## 実行環境
現代的なブラウザー。JsBarcode 3.11.6 を外部CDNから読み込む。ライブラリの実ロードは未確認。ログイン・位置情報・カメラは不要。架空データだけを使用する。ローカル試験ではHTMLとapp.jsを同じ場所に保存し、必要に応じてローカルHTTPサーバーで開く。

## 操作
線幅を1、2、3に変える。下の番号は固定のまま、バーの横幅を比較する。

## 期待結果
同じ番号でもwidthを増やすと全体の横幅が増える。実際の読み取り品質は未確認。

## 仕組み
JsBarcodeはSVGに符号化したバーを生成する。formatをCODE128に固定し、widthだけ変更する。

## 応用
棚札の表示サイズの検討に使える。実用印刷では余白、解像度、読み取り装置、規格を検証する。

## 切り分け
結果が表示されなければ開発者ツールのNetworkでCDN取得を確認し、Consoleのエラーを読む。組織の通信制限を回避しない。HTMLとapp.jsの配置も確認する。

## 検証・出典
公式資料：https://github.com/lindell/JsBarcode
依存URL：https://cdn.jsdelivr.net/npm/jsbarcode@3.11.6/dist/JsBarcode.all.min.js
生成時にHTMLの入力ID・コード・説明を静的に照合。実行可能な検査：node --check app.js。Node検査およびブラウザー実行、CDN応答、モバイル、WordPressは未確認。外部通信先に通常の接続情報は伝わるが、教材コードは入力をアップロードしない。依存ライセンスの適用条件は未確認です。利用・再配布前に確認してください。
