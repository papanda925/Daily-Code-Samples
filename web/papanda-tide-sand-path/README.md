# 満ち潮の砂浜｜JavaScriptで時間制限と移動できるマスを試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-tide-sand-path/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-tide-sand-path/)

潮が満ちる砂浜に5枚の道があります。先へ進むとき、次のマスが水没していなければ移動成功。灯台へ着く前に道が消えたら終了です。

操作：1キー／一歩進む。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

道ごとに消える時刻を持たせ、移動先の期限と現在時刻を比較します。到着位置を更新する前に、通れるかを判断します。

次のマスは2秒で水没。開始後1秒と2秒で次へ進む結果を比較します。道の期限は進むにつれて長くなります。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://www.w3.org/TR/hr-time-3/#dom-performance-now
- https://tc39.es/ecma262/#sec-binary-logical-operators

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
