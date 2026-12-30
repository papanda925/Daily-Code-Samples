# 巡回する鉢植え｜JavaScript：配列の循環シフト

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-rotating-pot-circle/)

輪に並んだ物の順序を保ち、端の要素を反対の端へ移す循環シフトを理解しよう。

## 遊び方

1. 4つの鉢の見本は花・葉・芽・実。左（1）、右（2）で輪全体を1つ回します。
2. 端の鉢が反対の端へ回り込みます。4つ全てが見本の同じ位置に来たら成功。
3. 左へ1回と右へ1回が逆の操作であることを比較し、もう一度でやり直す。

## 教材の焦点

配列の各位置、左・右の次状態と見本の差を見えるように変更。

[HTML本体](../../docs/demos/papanda-rotating-pot-circle/index.html)。HTML単体で動作、外部通信・保存なし。

## 検査

`node web/papanda-rotating-pot-circle/test.cjs` — 22項目合格（実JavaScript、模擬DOM・時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
