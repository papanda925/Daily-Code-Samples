# コンセントの席替え｜JavaScriptで点灯順の配列と先入れ先出しを試す

## ライブデモ

[その場で試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-socket-order-lights/)

点灯順を先頭から読み、正しい入力でだけ先頭を取り除く。

## 遊び方・操作

1. 橙・青・紫が点灯順。画面の色ボタン（1青・2紫・3橙）を順に選ぶ。
2. 違う順番では数えず、間違いだけ1増える。
3. 全部消灯すれば成功、もう一度で初期化。

先頭を明示し、誤選択では列を保持する理由、残り順と間違い数を表示。

[HTML本体](../../docs/demos/papanda-socket-order-lights/index.html)。

## 検査

`node web/papanda-socket-order-lights/test.cjs` — 22項目合格（実JavaScript、模擬DOM・必要に応じ模擬時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
