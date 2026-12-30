# Web Locks APIで架空の作業を順番待ちさせる

## ライブデモ

[GitHub Pagesで試す](https://papanda925.github.io/Daily-Code-Samples/demos/web-locks-tab-work-queue/)

JavaScriptを有効にして、Aを開始→Bを開始→Aを終了します。実APIを使う場合はHTTPSまたは `http://127.0.0.1:8000/` など安全なコンテキストで開きます。同梱ファイルを置いたフォルダーで `python -m http.server 8000 --bind 127.0.0.1`、終了はCtrl+C。実APIモードと表示される同じURLを同じブラウザーの二つのタブで開くと比較できます。模擬モードは一枚のページだけです。

架空の状態表示のみ。外部通信、永続化、実アカウントはありません。Node.js v24.24.0の模擬キュー・代替DOMで7シナリオを確認。実ブラウザー、実Web Locks、別タブ間の動作は未確認です。

保存先：`docs/demos/web-locks-tab-work-queue/index.html` と `web/web-locks-tab-work-queue/README.md`。

## 比較教材の見方

画面の1〜3を順に読み、Aが保持中のBの待機、終了・取消を、番号付きの作業順表示でも確認し、その後に同じ初期値10のロックなし（11）と順番実行（12）を比較します。比較部分は純粋な計算模型で、実Web Locks APIの実測とは別です。

- `makeModel` は一ページ内の模擬キュー。 `start` は実APIまたは模擬の申請、`stop` は待ち取消または保持終了。
- `compareCounter` は読み取り・書き込みの順番を整数で模型化。実データを変更しません。作業順の行はこのページで発生した操作の記録で、別タブの実際の時刻や状態は収集しません。
- `node web/web-locks-tab-work-queue/test-live.mjs` で模擬DOMとキュー・比較を検査。
