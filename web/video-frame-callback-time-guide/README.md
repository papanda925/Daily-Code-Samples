# requestVideoFrameCallback：1コマと時刻

## ライブデモ

[GitHub Pagesで試す](https://papanda925.github.io/Daily-Code-Samples/demos/video-frame-callback-time-guide/)

`index.html` を開き、模擬値を一コマずつ進めます。APIとMP4デコードに対応する環境では、自作動画を再生して実APIモードの欄を試せます。動画内とページ内、壁時計の時刻は別です。

図形を描いて生成した無音MP4をHTML内に同梱。ffprobeで3秒・8 fps・24コマ・動画ストリームのみと確認しました。Node v24.24の模擬DOM7条件を確認。実ブラウザーでの再生、動画フレーム通知、Pages公開は未確認です。外部通信・録画・実データはありません。

保存先：`docs/demos/video-frame-callback-time-guide/index.html` と `web/video-frame-callback-time-guide/README.md`。
