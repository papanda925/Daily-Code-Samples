# 霧の点灯散歩｜JavaScriptで訪問済み座標と表示範囲の分離を試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-fog-lantern-walk/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-fog-lantern-walk/)

霧の5×5の盤面で灯りを持って歩きます。一歩先まで見え、訪れたマスは灯りの跡として残ります。灯台に到達して終了。

操作：1キー／上、2キー／右、3キー／下、4キー／左。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

現在の座標と訪問したマスの集合を分けて持ちます。現在地の周りと訪問済みのマスだけを表示すると、移動可能な場所を表示情報から切り分けられます。

右へ一歩進み、前の位置に灯りの印が残るか見ます。盤面の外へ移動するボタンを押しても位置は変わりません。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://html.spec.whatwg.org/multipage/canvas.html#drawing-model
- https://tc39.es/ecma262/#sec-array.prototype.some
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
