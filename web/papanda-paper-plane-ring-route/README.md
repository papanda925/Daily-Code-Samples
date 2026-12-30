# 紙飛行機の通学路｜JavaScriptで上下移動と複数座標の通過判定を試す

## ライブデモ

[その場で試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-paper-plane-ring-route/)

風と自分の操作の加算で高さを決め、区間ごとの見本を通過する。

## 遊び方・操作

1. 6区間で高さ0〜4。上昇（1）、維持（2）、下降（3）。
2. 次の高さ＝今の高さ＋補正＋風（範囲0〜4）。リングの高さと一致で1点。
3. 6区間終了、通過履歴を確認。もう一度で再挑戦。

現在高さ・風・目標、候補3操作、処理済み区間の判定履歴を明示。

[HTML本体](../../docs/demos/papanda-paper-plane-ring-route/index.html)。

## 検査

`node web/papanda-paper-plane-ring-route/test.cjs` — 26項目合格（実JavaScript、模擬DOM・必要に応じ模擬時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
