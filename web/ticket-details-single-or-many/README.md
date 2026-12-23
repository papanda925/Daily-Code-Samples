# チケットを2枚、同時に開く？ HTMLだけで開き方を変える

## ライブデモ

GitHub Pages公開先（公開用HTML配置済み・実ブラウザーとPages配信は未確認）：https://papanda925.github.io/Daily-Code-Samples/demos/ticket-details-single-or-many/

[HTMLソース](../../docs/demos/ticket-details-single-or-many/index.html) を取得してブラウザーで開くと、追加の依存なしで確認できます。

## 試し方

1. 「一度に一枚」で公演Aを開き、続いてBを開きます。対応ブラウザーではAが閉じます。
2. 「二枚とも開ける」に変えて、AとBを開きます。時間と持ち物を並べて確認できます。
3. 切り替えても両方開いたままなら、`details name` に対応しているか確認します。対応していなくても各チケットは個別に開けます。

**ねらい：** ネイティブの開閉と、複数の開閉欄を一つのグループにする設定を分ける。

## 技術・確認範囲

- [WHATWG HTML：details要素](https://html.spec.whatwg.org/multipage/interactive-elements.html#the-details-element)
- 依存：標準HTML/CSS/JavaScriptのみ。外部通信なし（利用者が出典リンクを開く操作は別）。架空データと自作の装飾。
- JSロジック：代用DOMで操作、状態、読み上げ用ラベルの更新を検査。ブラウザー実機、描画、GitHub Pages・WordPress表示は未確認。


## 2026-12-23 代用環境の検査

保存HTMLと同じJavaScriptを代用DOMで実行。5項目確認。

- PASS: 初期グループ名設定
- PASS: グループ解除
- PASS: 2枚のカウント
- PASS: 1枚へ整理
- PASS: 枚数更新

CSS・実ブラウザーの描画、スマホ操作、Pages配信は未確認。ここでの検査はJavaScriptの操作・状態・計算の確認です。
