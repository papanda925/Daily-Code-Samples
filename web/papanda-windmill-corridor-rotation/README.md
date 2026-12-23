# 風車の回廊｜JavaScript：回転状態と出口方向の一致

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-windmill-corridor-rotation/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-windmill-corridor-rotation/)

回転通路に乗り、向きが見本の180度になったところで降ります。通路は90度ごとに回ります。次の出口は270度、最後は0度です。

操作：1キー／90°回転、2キー／降りる。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

角度の状態を90度ずつ変化させ、360度で一周させます。移動を許可する条件は通路の角度と目標の角度の一致です。

180度に合わせるには回転を2回押します。90度で降りようとしたときの拒否と比べます。3つの出口を通過します。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-math.sin
- https://www.w3.org/TR/css-transforms-1/#transform-property
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
