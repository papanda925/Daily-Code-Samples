# 風車の回廊｜JavaScript：回転状態と出口方向の一致

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-windmill-corridor-rotation/)

通路の向きを90度ずつ変え、目標角度との一致で降りる条件を作ろう。

## 遊び方

1. スタートで0度。90°回転（1）、降りる（2）を使います。
2. 出口は順に180°、270°、0°。通路と出口の方向が同じときだけ通過。
3. 角度が違うまま降りて拒否を確認し、3つ通過で成功。もう一度でリセット。

## 教材の焦点

現在・目標・次の角度・必要回転数を可視化。終了時の不自然な角度表示を解消。

[HTML本体](../../docs/demos/papanda-windmill-corridor-rotation/index.html)。HTML単体で動作、外部通信・保存なし。

## 検査

`node web/papanda-windmill-corridor-rotation/test.cjs` — 28項目合格（実JavaScript、模擬DOM・時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
