# 棚板の長さ｜JavaScript：合計の保存と隣接移動の回数

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-bookshelf-minimal-transfer/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-bookshelf-minimal-transfer/)

棚3段に本が6、2、4冊あります。隣の棚への移動だけで各棚4冊にそろえます。移動の回数も表示します。

操作：1キー／1→2、2キー／2→1、3キー／2→3、4キー／3→2。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

本の総量は固定され、移動で出発棚を1減らし到着棚を1増やします。目標との冊数の差を見ながら近い棚へ移す回数を減らします。

1段目から2段目へ2回移すと全4冊にそろいます。他の棚を経由すると手数が増えますが総数は変わりません。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-additive-operators
- https://tc39.es/ecma262/#sec-binary-logical-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
