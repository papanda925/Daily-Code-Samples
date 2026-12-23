# 夜行便の連結｜JavaScriptで位置差と速度差のAND条件を試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-night-train-coupling/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-night-train-coupling/)

左から来る客車と右の客車を連結。左車を近づけ、速度を合わせてから連結ボタンを押します。位置と速度の両方が許容差以内なら成功です。

操作：1キー／進む、2キー／減速、3キー／1つ戻る、4キー／連結。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

位置だけ近くても、速度差が大きければ安全な連結判定にはなりません。ここでは鉄道の実際の運転ではなく、位置と速度という二つのゲーム内の値を比較する練習です。

位置を一致させたまま速度を変えて連結します。速度差が大きい結果と、両方を合わせた結果を比べます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-binary-logical-operators
- https://tc39.es/ecma262/#sec-additive-operators
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
