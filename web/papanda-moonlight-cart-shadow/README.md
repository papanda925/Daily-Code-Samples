# 月面ライト便｜JavaScriptで時刻区間に応じた入力の有効化を試す

## ライブデモ

[その場で試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-moonlight-cart-shadow/)

光と影が周期で切り替わる時間帯に応じて操作の効果を変える。

## 遊び方・操作

1. スタートで光。1000msごとに影と光が切替。
2. 前進（1）は影なら1進む。光では位置不変。
3. 5進むと成功、別タブで休止、再挑戦で0へ。

位相・前進の可否・次の切替までの時間・到達数を表示。

[HTML本体](../../docs/demos/papanda-moonlight-cart-shadow/index.html)。

## 検査

`node web/papanda-moonlight-cart-shadow/test.cjs` — 21項目合格（実JavaScript、模擬DOM・必要に応じ模擬時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
