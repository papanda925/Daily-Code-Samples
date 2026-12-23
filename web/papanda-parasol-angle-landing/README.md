# パラソルふわり｜JavaScriptで角度を横方向の移動量にする三角関数を試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-parasol-angle-landing/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-parasol-angle-landing/)

風を受けるパラソルの角度を左に傾ける、まっすぐ、右に傾ける、から選択。6回下降後に地面の目印2へ近づけます。

操作：1キー／左、2キー／まっすぐ、3キー／右。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

角度をラジアンでMath.sinに渡して横方向の成分を求めます。毎回の横移動に風を加え、着地後の位置が目標から0.75以内か比較します。

右に傾けたときと左に傾けたときで、横方向の位置が変わることを見ます。向きをずっと固定した場合と途中で調整した場合を比べます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-math.sin
- https://tc39.es/ecma262/#sec-multiplicative-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
