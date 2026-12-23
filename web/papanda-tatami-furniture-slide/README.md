# 和室の家具替え｜JavaScript：平行移動後の占有領域の判定

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-tatami-furniture-slide/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-tatami-furniture-slide/)

5×5の和室で2マスの家具と1マスのスツールを平行移動。出口は右端中央。家具を移して通り道を空け、スツールを外へ導きます。

操作：1キー／上、2キー／右、3キー／下、4キー／左、5キー／家具／椅子。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

家具は位置と幅、高さで占有するマスが決まります。移動先でほかの家具と重ならないか、壁の外に出ないかを判定してから位置を更新します。

スツールの前の家具を下に移動してからスツールへ切り替え、右へ4マス進むと出口。家具を動かさず右に進めると拒否されます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-array.prototype.some
- https://tc39.es/ecma262/#sec-additive-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
