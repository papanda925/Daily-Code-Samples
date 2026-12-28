# チェスで移動できるマスを可視化する｜chess.js

初期配置で選んだ白の駒の合法手を一覧と盤面に表示する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/chess-legal-moves/ （Pages反映・実ブラウザー未確認）
- [HTML](../../docs/demos/chess-legal-moves/index.html)
- [JavaScript](../../docs/demos/chess-legal-moves/app.js)

## 実行環境
現代的なブラウザー。chess.js 1.4.0 を外部CDNから読み込む。ライブラリの実ロードは未確認。ログイン・位置情報・カメラは不要。架空データだけを使用する。ローカル試験ではHTMLとapp.jsを同じ場所に保存し、必要に応じてローカルHTTPサーバーで開く。

## 操作
e2、g1、a1を順に選ぶ。移動候補が緑色になる盤面と一覧を比べる。

## 期待結果
e2のポーンはe3/e4、g1のナイトはf3/h3、a1のルークは初期配置では移動不可。

## 仕組み
Chessで初期局面を作り、moves({square,verbose:true})で合法手を取得する。toが移動先。board()で盤面を読み出す。

## 応用
ボードゲーム教材やルール確認に使える。最善手を求めるAIではなく合法手の列挙である。

## 切り分け
結果が表示されなければ開発者ツールのNetworkでCDN取得を確認し、Consoleのエラーを読む。組織の通信制限を回避しない。HTMLとapp.jsの配置も確認する。

## 検証・出典
公式資料：https://github.com/jhlywa/chess.js
依存URL：https://cdn.jsdelivr.net/npm/chess.js@1.4.0/dist/esm/chess.js
生成時にHTMLの入力ID・コード・説明を静的に照合。実行可能な検査：app.jsをapp.mjsへコピーして node --check app.mjs。Node検査およびブラウザー実行、CDN応答、モバイル、WordPressは未確認。外部通信先に通常の接続情報は伝わるが、教材コードは入力をアップロードしない。依存ライセンスの適用条件は未確認です。利用・再配布前に確認してください。
