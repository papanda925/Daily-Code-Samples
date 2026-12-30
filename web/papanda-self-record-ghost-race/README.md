# セルフチェック旅｜JavaScript：操作の履歴と再生

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-self-record-ghost-race/)

自分の操作を記録し、前回の自分と同じ手数で競争する仕組みを理解しよう。

## 遊び方

1. スタート後に前進（1）と待機（2）で5区間進む。待機も記録されます。
2. 完走してから記録と競争（3）を押し、前回の動きと比べます。
3. 先に5区間到着した側が勝ち。同じ手数で到着なら同着。スタート／もう一度は記録も消します。

## 教材の焦点

前回の操作列、現在の手数、次のゴースト操作、到着手数を目で確認。記録と初期化の違いを明確化。

[HTML本体](../../docs/demos/papanda-self-record-ghost-race/index.html)。HTML単体で動作、外部通信・保存なし。

## 検査

`node web/papanda-self-record-ghost-race/test.cjs` — 31項目合格（実際のJavaScriptと模擬DOM・時計）。実ブラウザー、スマホ、Pages公開表示は未確認。
