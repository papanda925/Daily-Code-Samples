# Excelの入力規則：貼り付け後の不正値を点検

警告が出なかった値でも、条件に合うかを後から点検し、円の解除と値の修正を区別する。

## ライブデモ

https://papanda925.github.io/Daily-Code-Samples/demos/excel-validation-circle-audit-lab/

## 試す順番

まず上限100で検査し、150が見つかることを確認。円だけ消す操作と値を修正する操作を比べる。上限の変更は業務上のルール変更です。

入力規則が残る仮想表の点検を模擬します。実際の複数シート、貼り付け方式や規則の上書きは再現しません。上限変更後は再検査します。

## コードとテスト

model.mjs が状態から結果を計算し、app.mjs が表とメッセージに反映します。

`node office/excel-validation-circle-audit-lab/test.mjs` と `node office/excel-validation-circle-audit-lab/ui-test.mjs` をリポジトリのルートで実行します。後者は簡易DOMを使った操作確認です。
