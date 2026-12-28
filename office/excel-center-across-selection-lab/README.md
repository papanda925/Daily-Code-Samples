# 結合と中央揃えは何が違う？

[ライブデモ](https://papanda925.github.io/Daily-Code-Samples/demos/excel-center-across-selection-lab/)

目的：同じ見出しの表示方法を変え、セルの構造を保つ方法を判断する。

A1:D1を使う模擬シートです。Excel実機の画面・表示を再現するものではなく、セルの構造を理解する教材です。

## 試す順番

1. 通常でA1だけに文字がある状態を確認。
2. 選択範囲内で中央を選び、4セルを保つことを確認。
3. セル結合を模擬し、構造の違いを比べる。

## ソース・検査

- [画面](../../docs/demos/excel-center-across-selection-lab/index.html)・[表示処理](../../docs/demos/excel-center-across-selection-lab/app.mjs)・[計算モデル](../../docs/demos/excel-center-across-selection-lab/model.mjs)
- [テスト](test.mjs)：リポジトリ直下の `node --test office/excel-center-across-selection-lab/test.mjs` で確認します。
- モデル4件・画面配線の代用DOM1件を実行しました。画面配線テストは `node --test office/excel-center-across-selection-lab/ui-test.mjs` で確認できます。
- 実際のOffice製品の操作、ブラウザー実描画・スマホ実機・Pages配信は未確認です。

[Microsoft公式の説明](https://support.microsoft.com/en-us/excel/analyze-data-in-excel)
