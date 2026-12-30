# シャッター一枚｜JavaScriptで中央からの距離を得点に変える

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-shutter-bird/)

中心からの符号付き差と距離を別に求め、距離から得点を出す。

## 遊び方

1. 開始で鳥が左から移動。
2. 中央付近で撮影。
3. 表示の符号付き差・距離・得点を確認して再挑戦。

## 教材の焦点

距離と符号付き差、判定時点の候補得点を表示。期限切れと0点の撮影を区別。

[HTML本体](../../docs/demos/papanda-shutter-bird/index.html)。HTML単体で動作。外部通信・永続保存なし。

## 検査

`node web/papanda-shutter-bird/test.cjs` — 8項目合格（実JavaScript、模擬DOM、題材に応じた時計や保存領域）。実ブラウザー・スマホ・Pages公開表示は未確認。
