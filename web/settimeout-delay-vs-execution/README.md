# 「3秒後」の表示が4秒になるのはなぜ？ setTimeoutの予約と実行を分けて見る

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/settimeout-delay-vs-execution/)

同じ3000msの予約で同期処理0・2・4秒の実測を比べる。

## 遊び方

1. 同期処理なしで3秒を測る。
2. 2秒処理あり、4秒処理ありを順に試す（操作が一時停止）。
3. 表で実測と指定の差を比較。

## 教材の焦点

0/2/4秒の比較表、明示的な警告、実測保持と入力値限定を追加。

[HTML本体](../../docs/demos/settimeout-delay-vs-execution/index.html)。HTML単体で動作。外部通信・永続保存なし。

## 検査

`node web/settimeout-delay-vs-execution/test.cjs` — 20項目合格（実JavaScript、模擬DOM、題材に応じた時計や保存領域）。実ブラウザー・スマホ・Pages公開表示は未確認。
