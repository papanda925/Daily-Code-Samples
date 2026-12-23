# セルフチェック旅｜JavaScript：操作の履歴と再生

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-self-record-ghost-race/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-self-record-ghost-race/)

5区間の道を前進・待機で進み、最初の試行で動きを記録します。次の試行で記録済みの自分の移動をゴーストとして同じ手数ごとに再生し、先着を比べます。

操作：1キー／前進、2キー／待機、3キー／記録と競争。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

操作履歴を配列に追加し、再挑戦では同じ手数の要素をゴースト位置に反映します。リプレイは記録済みの入力を使うため、実時間ではなく手数に合わせた比較です。

一度待機を入れて5区間を完走し、「記録と競争」を押します。次は待たず前進すると、前の自分より少ない手数で着けます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-array.prototype.push
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
