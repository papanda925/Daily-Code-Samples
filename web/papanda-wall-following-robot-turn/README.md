# 壁つたいロボ｜JavaScriptで進行方向の循環と壁座標の判定を試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-wall-following-robot-turn/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-wall-following-robot-turn/)

5×5の盤面を進むロボット。左・右で方向を回してから前へ進め、壁に当たらないよう出口4,4を目指します。

操作：1キー／左回転、2キー／前へ、3キー／右回転。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

四方向を0〜3の番号で管理し、回転後に4で割った余りを取ることで一周させます。現在の方向に対応する移動量を取り出して、移動先が壁かどうかを判定します。

最初の方向は右です。壁の方向へ前進すると位置が変わりません。右回転で下を向き、壁を避けて進みます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-numeric-types-number-remainder
- https://tc39.es/ecma262/#sec-additive-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
