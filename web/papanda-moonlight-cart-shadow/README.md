# 月面ライト便｜JavaScriptで時刻区間に応じた入力の有効化を試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-moonlight-cart-shadow/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-moonlight-cart-shadow/)

月光が当たる間は停止し、影が来た間だけ台車を1区画進めます。影の表示を見て5区画を移動します。

操作：1キー／台車を進める。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

0〜1999ミリ秒を周期として扱い、後半だけ影にします。時間が範囲内かどうかの条件を操作の先頭に置けば、光が当たっているときに移動しません。

光のときと影のときで同じボタンを押し、台車の位置が変わったかを観察します。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://www.w3.org/TR/hr-time-3/#dom-performance-now
- https://tc39.es/ecma262/#sec-additive-operators

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
