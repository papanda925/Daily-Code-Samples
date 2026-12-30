# 影絵の展示台｜JavaScript：物体の高さと影の投影の計算

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-shadow-display-blocks/)

高さから影の長さを計算する単純なモデルで、見本との差を減らそう。

## 遊び方

1. スタートで3つの高さは1、見本の影は2・4・6。高さ＋（1）、高さ−（2）、次の積み木（3）で操作。
2. この教材の影は高さ×2。実際の光の物理ではなく、計算を学ぶためのルール。
3. 3つとも見本と一致したら成功。高さは0〜4、もう一度で戻ります。

## 教材の焦点

積み木ごとの高さ×2、見本との差、上下限、選択対象を表示。架空の計算モデルであることを明示。

[HTML本体](../../docs/demos/papanda-shadow-display-blocks/index.html)。HTML単体で動作、外部通信・保存なし。

## 検査

`node web/papanda-shadow-display-blocks/test.cjs` — 26項目合格（実JavaScript、模擬DOM・時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
