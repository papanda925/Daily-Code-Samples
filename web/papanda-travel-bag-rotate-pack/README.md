# 旅行かばんの隙間｜JavaScript：形状の回転と占有マスの衝突

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-travel-bag-rotate-pack/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-travel-bag-rotate-pack/)

5×5のかばんに2つのL字形の小物と棒を詰めます。位置を上下左右に動かし、回転してから置く。かばんからはみ出したり重なったりする場所には置けません。

操作：1キー／上、2キー／右、3キー／下、4キー／左、5キー／回転、6キー／置く。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

小物の形を相対座標の配列で表し、90度回転で座標を変換します。絶対位置に足した結果が盤面内か、すでに他の小物があるかを一つずつ調べます。

最初のL字を回転して形が変わることを見ます。配置後、同じ場所に次の形を置くと拒否され、別の空きマスに移せます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-array.prototype.some
- https://www.w3.org/TR/css-transforms-1/#transform-property
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
