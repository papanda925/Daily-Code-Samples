# 巡回する鉢植え｜JavaScript：配列の循環シフト

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-rotating-pot-circle/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-rotating-pot-circle/)

輪に並んだ4つの鉢植えを順番を維持しながら回転し、花・葉・芽・実の見本と一致させます。左・右へ輪を1つ回します。

操作：1キー／左へ1つ、2キー／右へ1つ。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

先頭を末尾へ移動すれば左回転、末尾を先頭へ移せば右回転になります。配列の並びの循環を保ったまま位置だけを変えられます。

現在は芽・実・花・葉。左または右へ2回回すと花・葉・芽・実に一致します。一回だけでは一致しません。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-numeric-types-number-remainder
- https://tc39.es/ecma262/#sec-array.prototype.shift
- https://tc39.es/ecma262/#sec-array.prototype.push
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
