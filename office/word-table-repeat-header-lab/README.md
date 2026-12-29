# Wordの表：ページをまたぐ見出し行

同じ明細をページ送りし、先頭行の繰り返しと手動改ページの違いを見比べる。

[デモを開く](https://papanda925.github.io/Daily-Code-Samples/demos/word-table-repeat-header-lab/)

1ページ4明細と仮定し、自動改ページと手動改ページによる見出しの違いを示します。Wordの印刷エンジンは実行しません。

## コード

- [model.mjs](../../docs/demos/word-table-repeat-header-lab/model.mjs)：入力と出力の関係を独立した関数で表す。画面から分離すると同じ条件を再現して検査できる。
- [app.mjs](../../docs/demos/word-table-repeat-header-lab/app.mjs)：操作をモデルへ渡し、結果を表示する。
- [index.html](../../docs/demos/word-table-repeat-header-lab/index.html)：操作と比較結果を並べる。

`node office/word-table-repeat-header-lab/test.mjs` でモデルの期待結果を確認できます。
