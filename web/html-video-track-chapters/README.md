# video / track：動画の章を選ぶ

## ライブデモ

[GitHub Pagesで試す](https://papanda925.github.io/Daily-Code-Samples/demos/html-video-track-chapters/)

`index.html` と `chapters.vtt` を同じフォルダーに置き、そのフォルダーで `python -m http.server 8000 --bind 127.0.0.1` を実行して `http://127.0.0.1:8000/` を開きます。終了はCtrl+C。動画はHTML内に入っています。章を選ぶとその開始時刻を動画に指定します。実際の再生位置を読み、開始時刻以上・終了時刻未満に当てはまる章名も表示します。重複や範囲外の場合はその旨を表示します。再生が止まっていれば、別途プレーヤーの再生を押します。

画面の「WebVTTから読み取った章」と「固定の時刻メモ」を見分けてください。外部サイトとは通信せず、別ファイルは同じ教材の章ファイルだけです。自作・無音動画はffprobeで6秒・36コマ・音声なし、Nodeの模擬DOMとVTTの区間を確認。実ブラウザーの再生・track読み取りは未検証です。

配置：`docs/demos/html-video-track-chapters/` にHTMLとchapters.vtt、`web/html-video-track-chapters/README.md`。

## 章を選ぶ練習

1. 2秒の四角を選ぶ。
2. プレーヤーで再生し、現在位置を確認する。
3. 4秒の三角へ移動する。章名の変更はVTTだけで行える。

教材のフォルダーで `node test.mjs` を実行すると、実際の教材JavaScriptを模擬DOMで試せます。21項目の検査を通過。動画の実再生・実端末での表示は別途確認してください。
