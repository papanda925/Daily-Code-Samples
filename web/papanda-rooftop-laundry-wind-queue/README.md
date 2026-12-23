# 屋上の洗濯物｜JavaScriptで配列の順序と先頭の取り出しを試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-rooftop-laundry-wind-queue/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-rooftop-laundry-wind-queue/)

屋上に干した布を風が当たりにくい側へ寄せるゲーム。表示された3回の風予告の先頭に合わせ、左風なら右へ、右風なら左に干し直します。選択すると次の予告へ進みます。

操作：1キー／左へ、2キー／右へ。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

予告は到着順に並ぶ配列です。先頭を取り出すと次の風が前に来ます。予告の並びを逆に読んでしまうと、後の風に合わせることになります。

左・右・左の予告に対して右・左・右を選ぶと全て成功します。一度わざと同じ側へ干して、正解数の違いを見ます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://www.w3.org/TR/hr-time-3/#dom-performance-now
- https://tc39.es/ecma262/#sec-array.prototype.push
- https://tc39.es/ecma262/#sec-array.prototype.shift

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
