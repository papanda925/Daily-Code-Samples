# 氷のひび｜JavaScriptで経過時間と消える足場の判定を試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ice-cracks-timed-step/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ice-cracks-timed-step/)

氷の上にいると足場にひびが入ります。表示された残り時間が0になる前に隣へ移動するボタンを押し、4枚の氷を渡り切ります。早く移動しても構いません。

操作：1キー／隣へ移る。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

時間はフレームの回数ではなく、開始からの経過を使って計算します。端末の描画頻度が変わっても同じルールになるように、1枚の氷には1600ミリ秒の期限を設定します。

開始後すぐ移動する、残りがわずかな時に移動する、何もしない、を比べます。成功と失敗が変わるのは期限の前後です。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://www.w3.org/TR/hr-time-3/#dom-performance-now
- https://tc39.es/ecma262/#sec-binary-logical-operators

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
