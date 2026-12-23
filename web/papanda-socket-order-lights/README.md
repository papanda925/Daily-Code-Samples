# コンセントの席替え｜JavaScriptで点灯順の配列と先入れ先出しを試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-socket-order-lights/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-socket-order-lights/)

同時に光っている三つのランプを点いた順に消します。青・紫・橙のラベルと点灯番号を示し、色に関係なく1番目から順に選びます。

操作：1キー／青、2キー／紫、3キー／橙。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

色ではなく、点灯順を保持した配列の先頭と選択した識別子を比較します。ランプが同時に見えても、記録されたイベントの順番は消えません。

最初は青（点灯順2）を押して失敗し、次に橙（1）、青（2）、紫（3）を選びます。失敗で並びが崩れないことを確認します。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-array.prototype.push
- https://tc39.es/ecma262/#sec-array.prototype.shift
- https://tc39.es/ecma262/#sec-binary-logical-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
