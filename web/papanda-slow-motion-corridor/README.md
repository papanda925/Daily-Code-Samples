# スローモーション回廊｜JavaScript：時間の倍率と残量制限

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-slow-motion-corridor/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-slow-motion-corridor/)

動く扉を通る3区画の回廊。通常は1手で扉の時間が2進み、低速ボタンなら1進みます。扉の位相が開いているときに進むと区画を突破できます。低速は3回までです。

操作：1キー／通常前進、2キー／低速前進、3キー／待つ。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

描画フレームではなく、ゲーム内の時間を操作ごとに更新します。低速モードは時間の進み方を半分にしますが、残量を引くため無制限には使えません。試作版は一手ずつ時間を進める方式です。

開始の位相0から通常前進は位相2へ、低速前進は位相1へ進みます。開く条件は位相1。先に低速を選ぶか通常を選ぶかで結果を比べます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://www.w3.org/TR/hr-time-3/#dom-performance-now
- https://tc39.es/ecma262/#sec-multiplicative-operators

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
