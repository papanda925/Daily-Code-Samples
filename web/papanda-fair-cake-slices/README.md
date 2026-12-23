# ケーキを公平に｜JavaScript：面積と飾りの配分を別々に計算

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-fair-cake-slices/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-fair-cake-slices/)

4×4に分割できるケーキを縦または横の1本の直線で切ります。両側の面積8マスずつ、飾り2個ずつになれば成功です。

操作：1キー／縦／横、2キー／切り口−、3キー／切り口＋、4キー／切る。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

面積と飾りの数は別々に集計します。面積が同じでも飾りの配置に偏りがあれば両方が公平という条件を満たさない場合があります。

縦の中央で切ると面積は8ずつですが、飾りは左に集まっています。横の中央で切ると面積と飾りが両方等しくなります。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-multiplicative-operators
- https://tc39.es/ecma262/#sec-additive-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
