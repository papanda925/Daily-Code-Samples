# スローモーション回廊｜JavaScript：時間の倍率と残量制限

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-slow-motion-corridor/)

扉を通る時刻を選び、限られた低速を使う理由を理解しよう。

## 遊び方

1. スタートを押すと位相0・低速残量3・通過0/3。
2. 通常前進（1）は時間＋2。低速前進（2）は時間＋1で残量を1使います。待つ（3）は＋2、通過しません。
3. 操作後の位相が1のときに前進すると通過。3区画通過で成功。低速が0なら通常前進または待つ。もう一度で最初から。

## 教材の焦点

時刻・位相・残量を分離し、通常・低速・待機の結果を同じ現在状態から予測。待機と閉扉を区別。

[HTML本体](../../docs/demos/papanda-slow-motion-corridor/index.html)。HTML単体で動作、外部通信・保存なし。

## 検査

`node web/papanda-slow-motion-corridor/test.cjs` — 32項目合格（実際のJavaScriptと模擬DOM・時計）。実ブラウザー、スマホ、Pages公開表示は未確認。
