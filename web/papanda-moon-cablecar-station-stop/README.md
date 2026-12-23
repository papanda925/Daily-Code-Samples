# 月見ケーブルカー｜JavaScriptで加速度と駅の位置の比較を試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-moon-cablecar-station-stop/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-moon-cablecar-station-stop/)

ケーブルカーを加速・減速して駅4、8、12へ停車させます。速度を0にして駅の位置と一致したら停車ボタンを押します。

操作：1キー／加速、2キー／進む、3キー／減速、4キー／停車判定。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

駅の配列を順番に読み、速度と位置を状態として持ちます。停止条件は速度が0で、現在位置が次の駅と一致することです。駅を通過した場合は次駅を勝手に進めません。

加速1回で速度1にし、4回前進。減速して停止し、駅を確定します。速度1のままで確定する場合と比べます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-additive-operators
- https://tc39.es/ecma262/#sec-multiplicative-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
