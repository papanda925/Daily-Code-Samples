# 吊り橋リレー｜JavaScript：二人の位置と橋を開く条件

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-suspension-bridge-relay/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-suspension-bridge-relay/)

二人で橋を渡ります。AはBが0番のスイッチ上にいるときだけ橋を渡れ、BはAが対岸2番のスイッチを踏むと進めます。両方が対岸に着けば成功です。

操作：1キー／Aを進める、2キー／Bを進める。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

二人の状態は独立して保持します。一方の行動に対する許可条件はもう一方の座標で判断します。片方だけを先に動かすと橋が開かない場合があることを確かめます。

Bの位置0を維持してAを2へ進めます。次にBを2まで進めると成功。Aが1の段階でBを進めようとすると拒否されます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-binary-logical-operators
- https://tc39.es/ecma262/#sec-isstrictlyequal
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
