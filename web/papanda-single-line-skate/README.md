# ひと筆スケート｜JavaScriptで座標の履歴と衝突判定を試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-single-line-skate/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-single-line-skate/)

5×5の氷上を一歩ずつ滑り、通ったマスを二度通らず12マスを目指します。左右の回転と前進を選びます。

操作：1キー／左回転、2キー／前へ、3キー／右回転。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

現在位置と以前通った位置の配列を別にして、移動先が配列に含まれるかを確かめます。見た目の線の上を通ったかではなく座標の一致で判定します。

初期位置は右向き。1歩進んでから右へ2回回転して左向きに戻し、前進すると過去のマスに当たり終了します。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-multiplicative-operators
- https://tc39.es/ecma262/#sec-additive-operators
- https://tc39.es/ecma262/#sec-binary-logical-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
