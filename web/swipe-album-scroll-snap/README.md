# レコード棚を指でめくる。カードが止まる位置をCSSで決める

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/swipe-album-scroll-snap/)

スクロール位置の候補指定と実測を横スクロールで比較。

## 遊び方

1. 吸着オンで指を離す。
2. 吸着オフで「間へ」を押す。
3. 最近のカード先頭との差を数で確認。

## 教材の焦点

カード間へ移動する同一条件の比較、実測scrollLeft・最近の先頭との差、リサイズ追従。CSSの実停止は実機未確認。

[HTML本体](../../docs/demos/swipe-album-scroll-snap/index.html)。HTML単体で動作。外部通信・永続保存なし。

## 検査

`node web/swipe-album-scroll-snap/test.cjs` — 15項目合格（実JavaScript、模擬DOM、題材に応じた時計や保存領域）。実ブラウザー・スマホ・Pages公開表示は未確認。
