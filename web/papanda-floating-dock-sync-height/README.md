# ゆらゆら波止場｜JavaScriptで三角関数による高さと差を試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-floating-dock-sync-height/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-floating-dock-sync-height/)

左右に揺れる足場の高さが近づいたとき「渡る」ボタンを押すゲーム。二つの波は異なる位相で動きます。高さの差が8以内なら成功です。

操作：1キー／渡る。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

Math.sinの結果はマイナス1から1までです。振幅と中心を組み合わせ、高さの変化に使うと周期的な動きを作れます。二つの足場の差を絶対値で判定します。

高さが離れている場合と重なっている場合を比較します。変化を色ではなく高さの数値でも確認できます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-math.sin
- https://tc39.es/ecma262/#sec-additive-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
