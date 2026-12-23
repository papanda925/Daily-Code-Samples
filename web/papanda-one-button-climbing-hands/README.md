# 一ボタン山登り｜JavaScriptで真偽値の反転と交互の入力を試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-one-button-climbing-hands/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-one-button-climbing-hands/)

一ボタンを押すと左右の手を交互に出します。次の棚には必要な手の表示があり、6段のうち届く棚だけ登ります。合わない手ではその場で手を入れ替えます。

操作：1キー／手を入れ替える。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

左と右の二状態は真偽値で扱えます。タップごとに状態を反転させると、ボタンを分けなくても交互に操作できます。登段と手の状態は別の変数で管理します。

最初は左手から開始し、次は右手を出す状態です。必要な手が右の棚では進み、必要な手と違う棚では位置が変わらないことを比べます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-isstrictlyequal
- https://tc39.es/ecma262/#sec-binary-logical-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
