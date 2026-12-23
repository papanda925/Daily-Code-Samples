# 影絵の展示台｜JavaScript：物体の高さと影の投影の計算

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-shadow-display-blocks/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-shadow-display-blocks/)

中心の照明は固定。3つの積み木の高さを変更し、影の長さを見本2、4、6に合わせるゲームです。高さを増やす、減らす、次の積み木を選ぶ、から操作します。

操作：1キー／高さ＋、2キー／高さ−、3キー／次の積み木。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

教材の光線を一定の角度と仮定し、影の長さを高さの2倍として単純化します。画面の見本と現在計算された長さを比較します。実際の光源の距離や形状を表す物理シミュレーションではありません。

高さ1から2へ変更すると影は2から4へ伸びます。1、2、3の順に高さをそろえ、影が見本2、4、6と一致するか確認します。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-multiplicative-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
