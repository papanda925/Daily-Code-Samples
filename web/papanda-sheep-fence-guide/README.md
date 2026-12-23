# ひつじを追わない牧場｜JavaScriptで条件によって変わる位置の更新を試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-sheep-fence-guide/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-sheep-fence-guide/)

羊を直接動かさず柵を左か右へ置いて進む方向を誘導。柵のない側に羊が1マス進み、右端の牧場に到着すると成功。左端から外へ出ると失敗です。

操作：1キー／左に柵、2キー／右に柵。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

操作する値は羊の座標ではなく柵の位置です。step 内では柵の側に応じて移動する方向を選び、羊の位置に加算します。ゲームでは誘導と対象の動作を分ける考え方が使えます。

最初の羊は中央。左に柵を置けば右へ1マス、右へ置けば左へ1マス移動します。左柵を選び続けて牧場へ案内します。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-additive-operators
- https://tc39.es/ecma262/#sec-array.prototype.some
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
