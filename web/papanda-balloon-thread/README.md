# 風船の毛糸｜JavaScriptで見た目とクリック判定を分ける

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-balloon-thread/)

見えるひもの絵と操作できる判定枠を区別し、どの要素を押したかを判定する。

## 遊び方

1. スタートして背景を押すと無効。
2. 点線枠のひもで成功、本体では失敗。
3. 6秒の期限内に押し、終われば再挑戦。

## 教材の焦点

押した要素名と判定の文字表示、背景無効の理由、判定枠と期限の関係を見える化。

[HTML本体](../../docs/demos/papanda-balloon-thread/index.html)。HTML単体で動作。外部通信・永続保存なし。

## 検査

`node web/papanda-balloon-thread/test.cjs` — 8項目合格（実JavaScript、模擬DOM、題材に応じた時計や保存領域）。実ブラウザー・スマホ・Pages公開表示は未確認。
