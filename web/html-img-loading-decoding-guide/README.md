# imgのloadingとdecodingを別々に比べる

## ライブデモ

[GitHub Pagesで試す（GitHub Pages）](https://papanda925.github.io/Daily-Code-Samples/demos/html-img-loading-decoding-guide/)

`index.html` を開き、「冒頭の画像」「補足画像」の例を選びます。次に二つの設定欄を一つずつ変え、属性の意味を比べます。画像は自作の架空PNGで、HTML内に同梱しています。外部画像、通信、追跡、入力は不要です。

Node.js v24.24.0で模擬DOM7条件とPNGヘッダーを確認。ネットワーク・復号・描画の実測およびPages表示は未確認です。

予定配置：`docs/demos/html-img-loading-decoding-guide/index.html` と `web/html-img-loading-decoding-guide/README.md`。

取得と復号の概念段階、操作前後の変更箇所、syncの例も追加。「現在の画像状態を読む」ではブラウザー上のimg.complete・naturalWidthを表示します。ただし表示の実時間、転送時間、描画完了の保証ではありません。`node web/html-img-loading-decoding-guide/test-live.mjs` で属性とUI・PNGヘッダーを確認します。実時間の検査ではありません。
