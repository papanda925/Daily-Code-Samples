# しおり留め｜JavaScriptで経過値の商と剰余でページを選ぶを試す

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-bookmark-page-stop/)

経過ミリ秒の商と余りを使って、ページ番号を1〜12で繰り返す。

## 遊び方

1. スタートで1ページ、250msごとに次のページ。12の後は1。
2. 止める（1）を押して8ページなら成功。開始後1750ms以上2000ms未満が最初の8ページ。
3. 押した時のページで判定を固定。もう一度で1ページに戻る。

## 教材の焦点

経過値の商・剰余・現在ページと次の更新までの時間を表示、8ページの時間範囲を説明。

[HTML本体](../../docs/demos/papanda-bookmark-page-stop/index.html)。HTML単体で動作。外部通信・永続保存なし。

## 検査

`node web/papanda-bookmark-page-stop/test.cjs` — 21項目合格（実JavaScript、模擬DOM、題材に応じた時計や保存領域）。実ブラウザー・スマホ・Pages公開表示は未確認。
