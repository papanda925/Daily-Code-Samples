# 折り返す階段｜JavaScript：方向によって変わる遷移表

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-switchback-stairs-route/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-switchback-stairs-route/)

1階から5階の不思議な階段へ。上る道と下る道は異なる階につながります。最短の手数で5階に着くルートを探します。

操作：1キー／上る、2キー／下る。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

階段ごとの到達階を配列にして、現在の階と選んだ方向から次の階を参照します。単純な足し算ではなく遷移表を使うと、同じ階でも方向ごとに違う移動先を指定できます。

1階から上ると3階。下ると2階。3階から下ると4階、4階から上れば5階に着きます。履歴からどの道を選んだかを確認できます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-array.prototype.push
- https://tc39.es/ecma262/#sec-array.prototype.some
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
