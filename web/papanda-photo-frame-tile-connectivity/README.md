# 写真立てモザイク｜JavaScript：隣接マスとつながり判定

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-photo-frame-tile-connectivity/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-photo-frame-tile-connectivity/)

5×5の写真立てに青いタイルを置いて、左上の青から右下の青まで辺でつながる模様を作ります。マスに移動して青と空白を切り替え、つながれば成功です。

操作：1キー／上、2キー／右、3キー／下、4キー／左、5キー／塗る／消す。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

上下左右を隣接とみなす探索で、置いた青のタイルをたどれるか判定します。斜めだけで接しているタイルは、辺でつながる条件を満たしません。

対角線上に青を置くだけでは成功しません。左上から上の行を右へ、右端を下へ続けるように置くと、辺でつながった道になります。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-array.prototype.some
- https://tc39.es/ecma262/#sec-isstrictlyequal
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
