# しおり留め｜JavaScriptで経過値の商と剰余でページを選ぶを試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-bookmark-page-stop/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-bookmark-page-stop/)

本のページが一定の間隔で順にめくられます。目標8ページが表示された瞬間にしおりを挟みます。1〜12を循環します。

操作：1キー／しおりを挟む。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

経過時間を250で割って整数部分を取り、12で割った余りから0〜11を得ます。ページ番号は1から始まるので最後に1を足します。配列の添字と人が読む番号を区別できます。

ページ1と8で止めると結果が変わります。一周して再び8になったときも同じ判定です。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-multiplicative-operators
- https://tc39.es/ecma262/#sec-numeric-types-number-remainder
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
