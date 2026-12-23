# 坂道チェックポイント｜JavaScriptで速度・位置の更新と範囲判定を試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-slope-checkpoint-braking/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-slope-checkpoint-braking/)

坂の上の球を1手ごとに進め、ブレーキで速度を下げます。位置9〜11の間で停止すると成功。行き過ぎれば失敗です。

操作：1キー／前進、2キー／減速、3キー／停止確認。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

位置は現在の速度を加えて更新します。停止は速度0と目標範囲内を両方確認して判定します。速度を減らす操作だけで位置が動くかはゲーム内の更新順で決めます。

速度3のまま3回進むと位置9。そこで減速して速度0にしてから停止する場合と、4回進んで範囲を過ぎる場合を比べます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-multiplicative-operators
- https://tc39.es/ecma262/#sec-additive-operators
- https://tc39.es/ecma262/#sec-binary-logical-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
