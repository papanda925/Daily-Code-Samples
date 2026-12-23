# まばたき看板｜JavaScriptで厳密等価と条件の優先順位を試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-blinking-sign-shape/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-blinking-sign-shape/)

見本は丸。看板が丸のときだけ「押す」、四角や三角なら「見送る」。6枚の看板が順番に現れます。色は毎回変わり、形とは独立です。

操作：1キー／押す、2キー／見送る。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

色の変化を条件に混ぜると、青い三角を正解と誤認するかもしれません。形を比較した結果だけを判定に使います。数字のIDを使う場合も文字列と数値を混ぜないようにするのが大切です。

丸が青でも橙でも押し、青の三角を見送ります。色を固定せず形だけ変えたときにも同じ判断ができることを比べます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-isstrictlyequal
- https://tc39.es/ecma262/#sec-binary-logical-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
