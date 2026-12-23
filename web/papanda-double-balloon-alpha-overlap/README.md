# ダブル気球の輪郭｜JavaScript：半透明の重なりと合成アルファ

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-double-balloon-alpha-overlap/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-double-balloon-alpha-overlap/)

2つの気球の透明度をそれぞれ0.25、0.5、0.75から調整し、重なった場所の不透明度0.75に合わせます。各気球の透明度も表示します。

操作：1キー／A＋、2キー／A−、3キー／B＋、4キー／B−、5キー／比較。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

2つの半透明が重なると単純な足し算で1以上になるのではなく、ソースオーバーのアルファ合成では a+b×(1−a) になります。ここでは同じ色の気球の不透明度だけを比較します。 不透明な背景に重ねた最終画面全体のアルファではなく、背景に重ねる前の二つの気球の合成値を表示しています。

0.5と0.5を重ねると不透明度0.75。0.25と0.25では0.4375です。別々の透明度を同じように増やして比べます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://www.w3.org/TR/compositing-1/#simplealphacompositing
- https://www.w3.org/TR/css-transforms-1/#transform-property
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
