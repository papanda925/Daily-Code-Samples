# 同じ写真なのに主役が消える？ ポスターの切り抜き位置を変える

## ライブデモ

GitHub Pages公開先（公開用HTML配置済み・実ブラウザーとPages配信は未確認）：https://papanda925.github.io/Daily-Code-Samples/demos/poster-object-position/

[HTMLソース](../../docs/demos/poster-object-position/index.html) を取得してブラウザーで開くと、追加の依存なしで確認できます。

## 試し方

1. 「月を見せる」を押す。左にある月が枠内に入るかを見ます。
2. 「街灯を見せる」を押す。枠と画像そのものは変わらず、右側が見えます。
3. ウィンドウの幅を変える。変化が小さければ、画像と枠の比率が近すぎないかを確認します。

**ねらい：** 元画像を切り取って保存する操作と、画面の枠でどこを見せるかを変える操作を区別する。

## 技術・確認範囲

- [CSS Images Level 3：object-position](https://www.w3.org/TR/css-images-3/#the-object-position)
- 依存：標準HTML/CSS/JavaScriptのみ。外部通信なし（利用者が出典リンクを開く操作は別）。架空データと自作の装飾。
- JSロジック：代用DOMで操作、状態、読み上げ用ラベルの更新を検査。ブラウザー実機、描画、GitHub Pages・WordPress表示は未確認。


## 2026-12-23 代用環境の検査

保存HTMLと同じJavaScriptを代用DOMで実行。5項目確認。

- PASS: 初期左寄せ
- PASS: 右寄せclass
- PASS: 画像同一
- PASS: 右ボタン状態
- PASS: 左に戻る

CSS・実ブラウザーの描画、スマホ操作、Pages配信は未確認。ここでの検査はJavaScriptの操作・状態・計算の確認です。
