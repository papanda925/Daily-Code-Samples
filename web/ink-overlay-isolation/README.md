# ポスターのインクが背景まで混ざる？ 色を混ぜる範囲を囲う

## ライブデモ

GitHub Pages公開先（公開用HTML配置済み・実ブラウザーとPages配信は未確認）：https://papanda925.github.io/Daily-Code-Samples/demos/ink-overlay-isolation/

[HTMLソース](../../docs/demos/ink-overlay-isolation/index.html) を取得してブラウザーで開くと、追加の依存なしで確認できます。

## 試し方

1. 「背景と混ぜる」で、ピンクの円のうち黄色い円からはみ出た部分を見ます。背後の縞の違いが色に影響します。
2. 「円の内側だけに限定する」で、はみ出た部分をもう一度見ます。外側の縞はブレンドの対象から外れます。
3. 二つの円が重なる所でも、円どうしの重なりは残ることを確かめます。

**ねらい：** 色の指定自体と、ブレンドの対象になる背景の範囲を区別する。

## 技術・確認範囲

- [Compositing and Blending Level 1：isolation](https://www.w3.org/TR/compositing-1/#isolation)
- 依存：標準HTML/CSS/JavaScriptのみ。外部通信なし（利用者が出典リンクを開く操作は別）。架空データと自作の装飾。
- JSロジック：代用DOMで操作、状態、読み上げ用ラベルの更新を検査。ブラウザー実機、描画、GitHub Pages・WordPress表示は未確認。


## 2026-12-23 代用環境の検査

保存HTMLと同じJavaScriptを代用DOMで実行。3項目確認。

- PASS: 分離class
- PASS: 範囲表示
- PASS: 分離解除

CSS・実ブラウザーの描画、スマホ操作、Pages配信は未確認。ここでの検査はJavaScriptの操作・状態・計算の確認です。
