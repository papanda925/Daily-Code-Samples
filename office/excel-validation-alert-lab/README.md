# 警告が出ても値は残る？

[ライブデモ](https://papanda925.github.io/Daily-Code-Samples/demos/excel-validation-alert-lab/)

目的：入力規則の停止・注意・情報と、貼り付け後の検査の違いを体験する。

評価値1～5を使う架空の表です。実際のExcelのダイアログとは異なる模擬教材です。

## 試す順番

1. 停止で10の直接入力を試す。
2. 注意・情報で続行を選ぶ。
3. 停止に戻して値の貼り付けを試し、検査とマーク解除を比較。

## ソース・検査

- [画面](../../docs/demos/excel-validation-alert-lab/index.html)・[表示処理](../../docs/demos/excel-validation-alert-lab/app.mjs)・[計算モデル](../../docs/demos/excel-validation-alert-lab/model.mjs)
- [テスト](test.mjs)：リポジトリ直下の `node --test office/excel-validation-alert-lab/test.mjs` で確認します。
- モデル6件・画面配線の代用DOM1件を実行しました。画面配線テストは `node --test office/excel-validation-alert-lab/ui-test.mjs` で確認できます。
- 実際のOffice製品の操作、ブラウザー実描画・スマホ実機・Pages配信は未確認です。

[Microsoft公式の説明](https://support.microsoft.com/en-us/excel/get-started/apply-data-validation-to-cells)
