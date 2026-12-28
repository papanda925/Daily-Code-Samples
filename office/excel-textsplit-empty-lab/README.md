# TEXTSPLITの空欄を残すか詰めるか

[動く体験教材](https://papanda925.github.io/Daily-Code-Samples/demos/excel-textsplit-empty-lab/)

架空の3列・4列の台帳を、単純なカンマ区切り文字列として比較する教材です。空欄を保持した結果と、空文字だけを除外した結果を並べて、列名と値がずれることを観察します。Excelそのものを実行していません。引用符付きCSV、複数区切り、改行、全項目空欄は扱いません。

- [画面](../../docs/demos/excel-textsplit-empty-lab/index.html)
- [計算モデル](../../docs/demos/excel-textsplit-empty-lab/model.mjs)
- [表示処理](../../docs/demos/excel-textsplit-empty-lab/app.mjs)
- [テスト](test.mjs)：リポジトリ直下で `node --test office/excel-textsplit-empty-lab/test.mjs` を実行。

モデルの6項目と代用DOMでの画面配線3項目をテスト済み。画面テストは `node --test office/excel-textsplit-empty-lab/ui-test.mjs` で実行できます。Excel実機、ブラウザー実描画、スマホ実機、Pages配信未確認。

[Microsoft公式：TEXTSPLIT](https://support.microsoft.com/en-us/excel/functions/textsplit-function)
