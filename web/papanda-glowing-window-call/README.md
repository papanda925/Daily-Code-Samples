# 光る窓番｜JavaScriptで先頭の番号と選択の厳密等価を試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-glowing-window-call/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-glowing-window-call/)

三つの窓の中から呼び出し番号を選びます。次の窓が配列で待っており、表示された番号に合う窓を時間内に押します。

操作：1キー／窓1、2キー／窓2、3キー／窓3。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

呼び出しの番号を取り出す処理とボタンで選んだ番号を比較する処理を分けます。期限が過ぎた場合も、成功数を増やさず次の呼び出しへ進めます。

最初の呼び出し2に2を選び、次の1で他の窓を選びます。さらに時間切れにすると、正解数に加わらないことを確認します。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-array.prototype.push
- https://tc39.es/ecma262/#sec-array.prototype.shift
- https://tc39.es/ecma262/#sec-isstrictlyequal
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
