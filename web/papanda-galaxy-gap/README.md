# 銀河のすき間｜ビットマスクで穴のあるピースの重なりを判定する

## ライブデモ

[その場で試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-galaxy-gap/)

穴のある形をマスごとのビットで表し、ANDで実際に重なるかを確認する。

## 遊び方・操作

1. 星雲環の左上を置く。
2. 小星を中央の穴へ配置。
3. 三連星と四連星を回転して残りを埋める。
4. 最後の配置判定の盤面・候補・ANDを確認。

配置前の盤面・候補・ANDの16ビットを表示し、範囲外と重なりを区別。元の回転・undo・reset維持。

[HTML本体](../../docs/demos/papanda-galaxy-gap/index.html)。

## 検査

`node web/papanda-galaxy-gap/test.cjs` — 20項目合格（実JavaScript、模擬DOM・必要に応じ模擬時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
