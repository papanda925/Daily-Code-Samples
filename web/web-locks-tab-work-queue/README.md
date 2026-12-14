# Web Locks APIで架空の作業を順番待ちさせる

## ライブデモ

[GitHub Pagesで試す（公開先予定・未配置）](https://papanda925.github.io/Daily-Code-Samples/demos/web-locks-tab-work-queue/)

JavaScriptを有効にして、Aを開始→Bを開始→Aを終了します。実APIを使う場合はHTTPSまたは `http://127.0.0.1:8000/` など安全なコンテキストで開きます。同梱ファイルを置いたフォルダーで `python -m http.server 8000 --bind 127.0.0.1`、終了はCtrl+C。実APIモードと表示される同じURLを同じブラウザーの二つのタブで開くと比較できます。模擬モードは一枚のページだけです。

架空の状態表示のみ。外部通信、永続化、実アカウントはありません。Node.js v24.24.0の模擬キュー・代替DOMで7シナリオを確認。実ブラウザー、実Web Locks、別タブ、Pagesは未確認です。

予定配置：`docs/demos/web-locks-tab-work-queue/index.html` と `web/web-locks-tab-work-queue/README.md`。
