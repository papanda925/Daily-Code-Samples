# 片面だけ光る箱｜JavaScript：転がす箱の面の置換

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-one-glowing-face-box-roll/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-one-glowing-face-box-roll/)

印の付いた箱を左右へ転がして4マス先まで移動し、印の面が上に戻ったら成功。4つの向きの状態が順に変わります。

操作：1キー／左へ転がす、2キー／右へ転がす、3キー／上面確認。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

左右に転がすたびに、上、右、下、左の面が入れ替わります。向きを0〜3の値で表し、移動位置と面の向きをそれぞれ判定します。

右へ1回転がすと印は側面、2回で下、4回で上へ戻ります。目標位置に着くだけではなく上面の条件も確認します。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-numeric-types-number-remainder
- https://tc39.es/ecma262/#sec-isstrictlyequal
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
