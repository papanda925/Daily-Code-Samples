# テーブルの光と影｜JavaScript：全マスの照明とランプの相互条件

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-table-light-no-direct-lamps/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-table-light-no-direct-lamps/)

3×3のテーブルにランプを置きます。同じ行と列を照らし、全マスを明るくしたうえで、ランプ同士が同じ行または列に並ばないようにします。

操作：1キー／上、2キー／右、3キー／下、4キー／左、5キー／ランプ切替。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

照らされたマスを判定する条件と、ランプ同士が照らし合っていない条件を別に持ちます。両方を満たした場合だけ成功にすると、見た目が明るいだけでは合格になりません。

同じ行に二つ置くと相互条件に違反します。対角線の3マスに各一つ置けば、すべて照らされて相互条件も満たします。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-array.prototype.some
- https://tc39.es/ecma262/#sec-binary-logical-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
