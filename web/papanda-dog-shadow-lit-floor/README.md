# 犬と影の追いかけっこ｜JavaScript：キャラクターごとに違う移動条件

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-dog-shadow-lit-floor/)

同じマスでもキャラクターによって通れるかが違うゲームを理解しよう。

## 遊び方

1. スタート後、上下左右（1〜4）で動き、犬／影（5）で操作対象を変えます。
2. 光と書いた床は犬だけ通れます。影は暗い床を選びます。
3. 二人が右下の出口に到着で成功。まず犬を右へ、影に切り替えて右を試し、拒否を比べよう。

## 教材の焦点

操作中のキャラと全方向の移動可否、光の床・盤面外の拒否理由を表示、5列の盤面を固定。

[HTML本体](../../docs/demos/papanda-dog-shadow-lit-floor/index.html)。HTML単体で動作、外部通信・保存なし。

## 検査

`node web/papanda-dog-shadow-lit-floor/test.cjs` — 31項目合格（実際のJavaScriptと模擬DOM・時計）。実ブラウザー、スマホ、Pages公開表示は未確認。
