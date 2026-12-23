# 迷子の風見鶏｜JavaScriptで移動後の向きの自動更新を試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-lost-weathercock-maze/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-lost-weathercock-maze/)

風見鶏は進むたびに向きが右へ90度変わります。前進・左調整・右調整を使い、5×5の出口を目指します。

操作：1キー／左調整、2キー／進む、3キー／右調整。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

向きの更新と移動の更新を一つの状態遷移で扱います。方向番号を4で割った余りにすることで、0〜3からはみ出さないようにできます。

最初は右向き。前へ進むと位置1,0で下向きになります。そこから前へ進もうとすると壁に当たるため、左調整で右を向いてから移動します。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-numeric-types-number-remainder
- https://tc39.es/ecma262/#sec-additive-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
