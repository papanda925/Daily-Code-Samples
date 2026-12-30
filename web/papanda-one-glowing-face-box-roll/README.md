# 片面だけ光る箱｜JavaScript：転がす箱の面の置換

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-one-glowing-face-box-roll/)

箱を転がすとき、位置と印のある面を別々の数値で表そう。

## 遊び方

1. スタートで位置0、印は上。左右へ転がす（1・2）と位置と面が変わります。
2. 上面確認（3）で、位置4と印が上の両方を確認。途中で確認しても成功しません。
3. 4マス右へ転がして確認すれば成功。左へ戻すと面も逆順に戻ります。

## 教材の焦点

位置と面の二条件、左右で逆順に変化する印の向き、端の拒否を表示。

[HTML本体](../../docs/demos/papanda-one-glowing-face-box-roll/index.html)。HTML単体で動作、外部通信・保存なし。

## 検査

`node web/papanda-one-glowing-face-box-roll/test.cjs` — 27項目合格（実JavaScript、模擬DOM・時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
