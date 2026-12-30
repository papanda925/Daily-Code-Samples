# 同じ写真なのに主役が消える？ ポスターの切り抜き位置を変える

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/poster-object-position/)

原画と同じ枠の3位置を比べ、画像を加工せず主役を選ぶ。

## 遊び方

1. 元の絵全体を確認。
2. 月・中央・街灯を選ぶ。
3. 画像URL・枠は同じで位置だけ変わる。

## 教材の焦点

同じ原画の全体を併記、0/50/100%の三択、選択位置を明示。既存の夜景SVGは無変更。

[HTML本体](../../docs/demos/poster-object-position/index.html)。HTML単体で動作。外部通信・永続保存なし。

## 検査

`node web/poster-object-position/test.cjs` — 15項目合格（実JavaScript、模擬DOM、題材に応じた時計や保存領域）。実ブラウザー・スマホ・Pages公開表示は未確認。
