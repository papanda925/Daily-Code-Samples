# 迷子の風見鶏｜JavaScriptで移動後の向きの自動更新を試す

## ライブデモ

[その場で試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-lost-weathercock-maze/)

一歩進めた後にだけ自動で向きを90度変え、次の動作を予測する。

## 遊び方・操作

1. 左（1）、前進（2）、右（3）。前進成功すると自動で右90度回転。
2. 壁や盤面外なら移動も自動回転も行わない。
3. 右下出口へ到着で成功。自動回転後の向きと候補を確認。

成功した前進だけ向きが回転すること、拒否で位置・向き維持、次の状態を予測表示。

[HTML本体](../../docs/demos/papanda-lost-weathercock-maze/index.html)。

## 検査

`node web/papanda-lost-weathercock-maze/test.cjs` — 27項目合格（実JavaScript、模擬DOM・必要に応じ模擬時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
