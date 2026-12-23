# ロープウェイの積み荷｜JavaScript：揺れの加算と範囲を守る調整

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ropeway-swaying-cargo/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ropeway-swaying-cargo/)

ロープウェイの荷台が揺れる中、荷物を左・右・そのままから選び6区間を移動。荷物位置が±2の範囲を逸脱したら失敗です。

操作：1キー／左へ補正、2キー／そのまま、3キー／右へ補正。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

揺れを周期的な数値に変換し、荷物の補正と加算します。搬送位置が許容範囲にあるかを各手で判定します。実際の荷台の力学ではなく、単純化した加算モデルです。

揺れの表示が正なら左、負なら右へ調整することを試します。何もしない場合と補正した場合で位置が異なることを確かめます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-math.sin
- https://tc39.es/ecma262/#sec-additive-operators
- https://tc39.es/ecma262/#sec-multiplicative-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
