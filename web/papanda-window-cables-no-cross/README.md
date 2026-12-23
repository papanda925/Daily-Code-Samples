# 窓辺のケーブル｜JavaScript：経路の座標集合と重なり判定

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-window-cables-no-cross/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-window-cables-no-cross/)

5×5の差込口AとBを同じ印の終点へ線で結びます。各線は上下左右に1マスずつ伸ばし、他の線や使用済みのマスを通れません。Aを結んでからBへ切り替えます。

操作：1キー／上、2キー／右、3キー／下、4キー／左。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

経路をマス番号の配列で保持すれば、追加したい点が他の経路に含まれているかを調べられます。ここでは格子上の経路なので、同じマスに線を重ねないルールです。

Aは左上0から右上4へ、Bは左下20から右下24へ結ぶと成功。Aの経路を進んだ後で同じマスへ戻ることはできません。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-multiplicative-operators
- https://tc39.es/ecma262/#sec-additive-operators
- https://tc39.es/ecma262/#sec-binary-logical-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
