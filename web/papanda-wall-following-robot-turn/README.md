# 壁つたいロボ｜JavaScriptで進行方向の循環と壁座標の判定を試す

## ライブデモ

[その場で試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-wall-following-robot-turn/)

方向を四つの番号で循環させ、前進先に壁があるかを調べる。

## 遊び方・操作

1. 左回転（1）、前進（2）、右回転（3）。回転では位置は変わらない。
2. ■は壁。前進で壁や盤面外に入ろうとしたら位置を維持。
3. 右下出口に到着で成功。次の座標を確認し、もう一度で再挑戦。

前進候補と壁・盤面外の拒否理由、左右回転後の向きを表示。

[HTML本体](../../docs/demos/papanda-wall-following-robot-turn/index.html)。

## 検査

`node web/papanda-wall-following-robot-turn/test.cjs` — 26項目合格（実JavaScript、模擬DOM・必要に応じ模擬時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
