# 氷のルンバ｜JavaScript：衝突するまで続けるループ

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ice-cleaning-robot-slide/)

氷で滑るロボットが、壁の直前まで移動するループを理解しよう。

## 遊び方

1. スタート後、上下左右（1〜4）を選ぶと止まるまで滑ります。
2. ■は壁、✓は清掃済み。右下の出口に到着すると成功。全床を掃除する必要はありません。
3. 次の移動で止まる場所を下の表で確かめてから押します。もう一度で盤面を初期化。

## 教材の焦点

停止予測・清掃増分・現在位置を表示、出口到達と清掃率の区別、5列の盤面表示固定。

[HTML本体](../../docs/demos/papanda-ice-cleaning-robot-slide/index.html)。HTML単体で動作、外部通信・保存なし。

## 検査

`node web/papanda-ice-cleaning-robot-slide/test.cjs` — 33項目合格（実際のJavaScriptと模擬DOM・時計）。実ブラウザー、スマホ、Pages公開表示は未確認。
