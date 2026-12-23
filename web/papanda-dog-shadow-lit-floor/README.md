# 犬と影の追いかけっこ｜JavaScript：キャラクターごとに違う移動条件

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-dog-shadow-lit-floor/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-dog-shadow-lit-floor/)

犬と影を別々に切り替え、5×5の出口へ進めます。犬は光の床を通れますが、影は光の床を踏めません。二人が右下へ到着したら成功です。

操作：1キー／上、2キー／右、3キー／下、4キー／左、5キー／犬／影。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

移動可能かを判定する際、キャラクターの種別と床の種別を比較します。全員に同じ通行制限を適用するのではなく、条件の組み合わせで差を作ります。

犬で右へ進むと光の床1を通れます。影に切り替えて同じ動作をすると拒否されます。影は下側の道を通ります。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-binary-logical-operators
- https://tc39.es/ecma262/#sec-isstrictlyequal
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
