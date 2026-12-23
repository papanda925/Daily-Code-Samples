# ほうきで雲掃除｜JavaScript：オーバーレイ状態と下の足場

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-cloud-broom-platform/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-cloud-broom-platform/)

霧のような雲の下に足場の印が隠れています。掃除する列を選んで雲を取り除き、各列にある足場をすべて見つけると成功。

操作：1キー／列1、2キー／列2、3キー／列3、4キー／列4、5キー／列5。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

地面の情報と雲で隠されているかの情報を別の配列で持ちます。雲だけを取り除いても地面のデータを消さないようにすれば、隠れていた足場を表示できます。

最初は5列に雲があり、1列目を掃くと足場の有無が分かります。同じ列を二度掃いても発見数は増えません。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-array.prototype.includes
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
