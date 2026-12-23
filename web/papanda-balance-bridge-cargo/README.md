# バランス橋｜JavaScriptで左右の重さの差と許容範囲を試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-balance-bridge-cargo/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-balance-bridge-cargo/)

橋の左右に荷物を置いて傾きを調整。渡る前に荷物の差が2以内になるよう移し、3回の異なる荷重条件で橋を渡ります。

操作：1キー／右→左へ1、2キー／左→右へ1、3キー／渡る。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

重さの総量を変えずに、左の重量と右の重量を更新します。差の絶対値を閾値と比較して、傾きが許容範囲かを見ます。

左7・右1では差6です。左から右へ1を移すと差が2ずつ減り、左5・右3なら渡れます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-multiplicative-operators
- https://tc39.es/ecma262/#sec-additive-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
