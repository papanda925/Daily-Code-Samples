# 月見ケーブルカー｜JavaScriptで加速度と駅の位置の比較を試す

## ライブデモ

[その場で試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-moon-cablecar-station-stop/)

位置・速度・次の駅を分けて、各駅の位置ちょうどで速度0にする。

## 遊び方・操作

1. 加速（1）で速度＋1（最大3）、前進（2）で位置＋速度、減速（3）で速度−1。
2. 停車（4）は位置が4→8→12の次駅と一致し、速度0なら成功。駅を越えると失敗。
3. 3駅で停車成功。条件を確認し、もう一度で初期化。

次駅との位置差、速度、前進候補、停車の二条件を表示。

[HTML本体](../../docs/demos/papanda-moon-cablecar-station-stop/index.html)。

## 検査

`node web/papanda-moon-cablecar-station-stop/test.cjs` — 31項目合格（実JavaScript、模擬DOM・必要に応じ模擬時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
