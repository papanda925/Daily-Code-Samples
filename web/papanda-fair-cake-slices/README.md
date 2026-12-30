# ケーキを公平に｜JavaScript：面積と飾りの配分を別々に計算

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-fair-cake-slices/)

ケーキの面積と飾りの個数を別々に数えて、二つの公平条件を同時に満たそう。

## 遊び方

1. 4×4のケーキに飾り4個。縦／横（1）、切り口−／＋（2・3）で線を選びます。
2. 青と橙は分ける側A・B。面積8:8と飾り2:2の両方になれば成功。
3. 切る（4）で判定。縦に中央で切った場合と、横に中央で切った場合を比べよう。

## 教材の焦点

A・Bの文字表示、面積と飾りの等しさを別表示、二条件の充足率に修正。

[HTML本体](../../docs/demos/papanda-fair-cake-slices/index.html)。HTML単体で動作、外部通信・保存なし。

## 検査

`node web/papanda-fair-cake-slices/test.cjs` — 26項目合格（実JavaScript、模擬DOM・時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
