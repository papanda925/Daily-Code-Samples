# 夜行便の連結｜JavaScriptで位置差と速度差のAND条件を試す

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-night-train-coupling/)

車両の位置差と速度差という二条件を別々に確かめる架空の連結パズル。

## 遊び方

1. スタートで位置0・速度3。進む（1）、ブレーキ（2）、後退（3）、連結（4）。
2. 右車の位置6から距離1以下、速度1の両方で連結成功。
3. 進むと速度の分だけ移動、後退は1だけ戻る。理由を確認し、一致させて再挑戦。

## 教材の焦点

位置差・速度差の成立を別表示、次の位置、連結の可否と二条件の充足率を表示。

[HTML本体](../../docs/demos/papanda-night-train-coupling/index.html)。HTML単体で動作。外部通信・永続保存なし。

## 検査

`node web/papanda-night-train-coupling/test.cjs` — 27項目合格（実JavaScript、模擬DOM、題材に応じた時計や保存領域）。実ブラウザー・スマホ・Pages公開表示は未確認。
