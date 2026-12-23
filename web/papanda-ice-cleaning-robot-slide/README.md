# 氷のルンバ｜JavaScript：衝突するまで続けるループ

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ice-cleaning-robot-slide/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ice-cleaning-robot-slide/)

氷上の掃除ロボットは方向を選ぶと、壁か盤面端で止まるまで滑ります。通過した床を掃除し、右下のゴールに到着します。

操作：1キー／上、2キー／右、3キー／下、4キー／左。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

移動可能かを繰り返し確認し、壁にぶつかる直前でループを終了します。1マスの移動と連続した移動を別に考えることで、停止条件が分かりやすくなります。

右へ滑ると壁の手前で止まります。下へ滑り、右へ進むとゴールに到達します。壁を越えて移動しないことを見ます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-array.prototype.some
- https://tc39.es/ecma262/#sec-additive-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
