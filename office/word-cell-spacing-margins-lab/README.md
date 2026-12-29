# Wordの表：文字の余白とセルの間隔

セル内余白とセル間隔を別々に動かし、文字と罫線の距離を比べる。

[デモを開く](https://papanda925.github.io/Daily-Code-Samples/demos/word-cell-spacing-margins-lab/)

HTMLの表で距離を表現する概念教材です。Wordの寸法・改ページや印刷結果を再現するものではありません。

## コード

- [model.mjs](../../docs/demos/word-cell-spacing-margins-lab/model.mjs)：入力と出力の関係を独立した関数で表す。画面から分離すると同じ条件を再現して検査できる。
- [app.mjs](../../docs/demos/word-cell-spacing-margins-lab/app.mjs)：操作をモデルへ渡し、結果を表示する。
- [index.html](../../docs/demos/word-cell-spacing-margins-lab/index.html)：操作と比較結果を並べる。

`node office/word-cell-spacing-margins-lab/test.mjs` でモデルの期待結果を確認できます。
