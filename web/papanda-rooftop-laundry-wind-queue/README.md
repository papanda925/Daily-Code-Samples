# 屋上の洗濯物｜JavaScriptで配列の順序と先頭の取り出しを試す

## ライブデモ

[その場で試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-rooftop-laundry-wind-queue/)

風の予告を先頭から一件ずつ処理する。

## 遊び方・操作

1. 風の反対へ左（1）・右（2）で移す。
2. 1回で風の先頭を取り除く。
3. 3件の正誤と履歴を見て再挑戦。

先頭・残り・処理履歴・正誤を可視化。

[HTML本体](../../docs/demos/papanda-rooftop-laundry-wind-queue/index.html)。

## 検査

`node web/papanda-rooftop-laundry-wind-queue/test.cjs` — 24項目合格（実JavaScript、模擬DOM・必要に応じ模擬時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
