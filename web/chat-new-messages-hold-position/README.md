# 読みかけの会話を守る

## ライブデモ

[GitHub Pages](https://papanda925.github.io/Daily-Code-Samples/demos/chat-new-messages-hold-position/)

[練習用HTML](../../docs/demos/chat-new-messages-hold-position/index.html)を保存して開き、履歴の途中を読んで「架空新着を1件追加」を二回押します。件数だけが増え、「新着を表示」で新着の先頭に移る設計です。メッセージの読み込みや送信はありません。代替DOMで指示を検査済み、実ブラウザーのスクロールや読み上げは未確認です。

## 操作の目的

会話を途中まで読み、新着2件を発生させて位置が変わらないことを確認してから、新着を表示します。保留中と表示済みの件数は別々です。表示済みは既読ではありません。

`node web/chat-new-messages-hold-position/test.mjs` で実教材JavaScriptの模擬DOM検査ができます。実際のスクロール・読み上げ動作は実ブラウザーで確認してください。
