# 和室の家具替え｜JavaScript：平行移動後の占有領域の判定

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-tatami-furniture-slide/)

家具を移す前に全部の占有マスを調べ、椅子と重ならないか判断しよう。

## 遊び方

1. 5×5の部屋で上下左右（1〜4）、家具／椅子（5）を使用。家具は横2マス、椅子は1マス。
2. 家具と椅子は重ねられず、部屋の外へ出られません。移動候補の理由を見て通路を空けます。
3. 椅子を右端中央の出口 (4,2) へ運べば成功。もう一度で再挑戦。

## 教材の焦点

家具の全占有マス、椅子の位置、全方向の許可・壁/重なり拒否を表示。出口到達を単なる横位置から区別。

[HTML本体](../../docs/demos/papanda-tatami-furniture-slide/index.html)。HTML単体で動作、外部通信・保存なし。

## 検査

`node web/papanda-tatami-furniture-slide/test.cjs` — 28項目合格（実JavaScript、模擬DOM・時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
