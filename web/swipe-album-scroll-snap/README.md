# レコード棚を指でめくる。カードが止まる位置をCSSで決める

## ライブデモ

GitHub Pages公開先（公開用HTML配置済み・実ブラウザーとPages配信は未確認）：https://papanda925.github.io/Daily-Code-Samples/demos/swipe-album-scroll-snap/

[HTMLソース](../../docs/demos/swipe-album-scroll-snap/index.html) を取得してブラウザーで開くと、追加の依存なしで確認できます。

## 試し方

1. 吸着オンで棚を指で横へめくり、手を離します。そのあと、カードのどの辺りに止まるかを見ます。
2. 吸着オフにして、同じように手を離します。カードの途中でも止まれることを見ます。
3. 横スクロール自体が動かないなら、棚よりカードの並びが長いかを確認します。押せる「前へ」「次へ」でも移動できます。

**ねらい：** 横に動かせることと、止まる位置を指定することを分けて考える。

## 技術・確認範囲

- [CSS Scroll Snap Level 1](https://www.w3.org/TR/css-scroll-snap-1/)
- 依存：標準HTML/CSS/JavaScriptのみ。外部通信なし（利用者が出典リンクを開く操作は別）。架空データと自作の装飾。
- JSロジック：代用DOMで操作、状態、読み上げ用ラベルの更新を検査。ブラウザー実機、描画、GitHub Pages・WordPress表示は未確認。


## 2026-12-23 代用環境の検査

保存HTMLと同じJavaScriptを代用DOMで実行。5項目確認。

- PASS: 吸着オフ
- PASS: ラベル自由
- PASS: 吸着オン
- PASS: 次カード目標座標
- PASS: 前へ戻る

CSS・実ブラウザーの描画、スマホ操作、Pages配信は未確認。ここでの検査はJavaScriptの操作・状態・計算の確認です。
