# 坂道チェックポイント｜JavaScriptで速度・位置の更新と範囲判定を試す

## ライブデモ

[その場で試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-slope-checkpoint-braking/)

位置の範囲と速度0という二条件で停止成功を判定する。

## 遊び方・操作

1. 位置0・速度3で開始。前進（1）、減速（2）、停止確認（3）。
2. 前進は位置＋速度、減速は速度−1（下限0）。位置9〜11・速度0の両方で成功。
3. 位置11を超えたら失敗。停止確認の条件不一致は続行可、もう一度でリセット。

位置と速度の条件、前進と減速後の予測を分離。メーターは条件の成立数。

[HTML本体](../../docs/demos/papanda-slope-checkpoint-braking/index.html)。

## 検査

`node web/papanda-slope-checkpoint-braking/test.cjs` — 24項目合格（実JavaScript、模擬DOM・必要に応じ模擬時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
