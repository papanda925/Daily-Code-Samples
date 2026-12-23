# 紙飛行機の通学路｜JavaScriptで上下移動と複数座標の通過判定を試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-paper-plane-ring-route/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-paper-plane-ring-route/)

紙飛行機で6区間を進みます。上昇・水平・下降から一つ選び、風の影響を受けた後に指定された高さのリングをくぐります。

操作：1キー／上昇、2キー／水平、3キー／下降。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

画面に表示された風を高さの更新に加えてからリングの高さを比較します。加算する順番を変えると判定が異なる場合があるので、進んだ後の値を基準にします。

最初の風は上向き1、今の高さは1。水平を選ぶと高さ2となり最初のリングに合います。次は下向きの風を見て進み方を決めます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-multiplicative-operators
- https://tc39.es/ecma262/#sec-additive-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
