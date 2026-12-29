# Excel フラッシュフィル：確定値と数式の違い

元のコードを変えると、確定値と数式の結果がどう違うかを見比べる。

[デモを開く](https://papanda925.github.io/Daily-Code-Samples/demos/excel-flash-fill-values-lab/)

ハイフンの前を取る規則を明示した簡略モデルです。Excelの推測エンジンや数式を実行するものではありません。

## コード

- [model.mjs](../../docs/demos/excel-flash-fill-values-lab/model.mjs)：入力と出力の関係を独立した関数で表す。画面から分離すると同じ条件を再現して検査できる。
- [app.mjs](../../docs/demos/excel-flash-fill-values-lab/app.mjs)：操作をモデルへ渡し、結果を表示する。
- [index.html](../../docs/demos/excel-flash-fill-values-lab/index.html)：操作と比較結果を並べる。

`node office/excel-flash-fill-values-lab/test.mjs` でモデルの期待結果を確認できます。
