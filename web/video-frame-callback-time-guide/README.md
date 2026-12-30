# requestVideoFrameCallback：1コマと時刻

## ライブデモ

[GitHub Pagesで試す](https://papanda925.github.io/Daily-Code-Samples/demos/video-frame-callback-time-guide/)

`index.html` を開き、模擬値を一コマずつ進めます。APIとMP4デコードに対応する環境では、自作動画を再生して実APIモードの欄を試せます。動画内とページ内、壁時計の時刻は別です。

図形を描いて生成した無音MP4をHTML内に同梱。ffprobeで3秒・8 fps・24コマ・動画ストリームのみと確認しました。Node v24.24の模擬DOM7条件を確認。実ブラウザーでの再生、動画フレーム通知、Pages公開は未確認です。外部通信・録画・実データはありません。

保存先：`docs/demos/video-frame-callback-time-guide/index.html` と `web/video-frame-callback-time-guide/README.md`。

## 操作と比較の理由

模擬値を進めてから表示予定だけ16ms遅らせ、mediaTimeは同じままでexpectedDisplayTimeだけが変わることを確認します。同じページ時計の差 expectedDisplayTime−now を表示します。模擬値では16msから32msへ変わりますが、実際の表示遅延を測った値ではありません。実動画の再生速度を変更する処理ではありません。

- showValues：秒とミリ秒を別の単位で書式化。
- watch：次のフレーム通知を予約し、一時停止時に解除。
- delay：元の模擬値を変えず表示予定の比較値を生成。
- `node web/video-frame-callback-time-guide/test-live.mjs`：模擬DOMと注入コールバックで検査。実ブラウザー未確認。
