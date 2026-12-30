# 霧の点灯散歩｜JavaScriptで訪問済み座標と表示範囲の分離を試す

## ライブデモ

[その場で試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-fog-lantern-walk/)

歩いたマスの履歴と、ランタンでいま見える範囲を別の状態として扱う。

## 遊び方・操作

1. 上下左右（1〜4）で霧の盤面を歩きます。
2. 現在位置と上下左右、訪問済みが見える。歩いていない隣のマスは訪問数に入らない。
3. 右下の灯台に到着で成功。もう一度で履歴を初期化。

訪問済みと現在見える範囲を別集計し、既訪問理由・出口到達の条件を明示。

[HTML本体](../../docs/demos/papanda-fog-lantern-walk/index.html)。

## 検査

`node web/papanda-fog-lantern-walk/test.cjs` — 27項目合格（実JavaScript、模擬DOM・必要に応じ模擬時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
