# video / track：動画の章を選ぶ

## ライブデモ

[GitHub Pagesで試す](https://papanda925.github.io/Daily-Code-Samples/demos/html-video-track-chapters/)

`index.html` と `chapters.vtt` を同じフォルダーに置き、そのフォルダーで `python -m http.server 8000 --bind 127.0.0.1` を実行して `http://127.0.0.1:8000/` を開きます。終了はCtrl+C。動画はHTML内に入っています。章を選ぶとその開始時刻を動画に指定します。再生が止まっていれば、別途プレーヤーの再生を押します。

画面の「WebVTTから読み取った章」と「固定の時刻メモ」を見分けてください。外部サイトとは通信せず、別ファイルは同じ教材の章ファイルだけです。自作・無音動画はffprobeで6秒・36コマ・音声なし、Nodeの模擬DOMとVTTの区間を確認。実ブラウザーの再生・track読み取りは未検証です。

配置：`docs/demos/html-video-track-chapters/` にHTMLとchapters.vtt、`web/html-video-track-chapters/README.md`。
