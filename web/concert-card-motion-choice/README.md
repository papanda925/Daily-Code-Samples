# 動かなくても伝わる。ライブ告知カードの動きを切り替える

## ライブデモ

GitHub Pages公開先（公開用HTML配置済み・実ブラウザーとPages配信は未確認）：https://papanda925.github.io/Daily-Code-Samples/demos/concert-card-motion-choice/

[HTMLソース](../../docs/demos/concert-card-motion-choice/index.html) を取得してブラウザーで開くと、追加の依存なしで確認できます。

## 試し方

1. 「告知を出す」を押す。通常の設定では、カードが少し下から出てきて、開いたことが文字でも出ます。
2. 一度閉じ、「動きを減らす」を有効にしてから、もう一度開きます。予定の中身と開閉表示は同じです。
3. 動きが見えなくても日時が表示されていれば操作は成功です。端末の設定もオンかどうか確かめられます。

**ねらい：** 画面を動かす演出を減らしても、操作結果と重要な情報を失わない構成にする。

## 技術・確認範囲

- [W3C WAI：動きを減らす設定を尊重するCSS](https://www.w3.org/WAI/WCAG22/Techniques/css/C39)
- 依存：標準HTML/CSS/JavaScriptのみ。外部通信なし（利用者が出典リンクを開く操作は別）。架空データと自作の装飾。
- JSロジック：代用DOMで操作、状態、読み上げ用ラベルの更新を検査。ブラウザー実機、描画、GitHub Pages・WordPress表示は未確認。


## 2026-12-23 代用環境の検査

保存HTMLと同じJavaScriptを代用DOMで実行。6項目確認。

- PASS: 告知表示
- PASS: 動き低減class
- PASS: 通常状態
- PASS: 端末設定優先
- PASS: 端末設定優先維持
- PASS: 閉じる

CSS・実ブラウザーの描画、スマホ操作、Pages配信は未確認。ここでの検査はJavaScriptの操作・状態・計算の確認です。
