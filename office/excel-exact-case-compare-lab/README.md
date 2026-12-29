# ExcelのEXACT：大小文字と空白を比べる

大文字小文字だけ違うコード、同じコード、末尾に空白があるコードを比較し、適切な式を選ぶ。

## ライブデモ

https://papanda925.github.io/Daily-Code-Samples/demos/excel-exact-case-compare-lab/

## 試す順番

受信コードを切り替え、通常比較とEXACTの違いを確認。空白付きの場合も試す。

固定されたASCIIコードだけを比較する概念模型です。Excelの照合規則、Unicode、数値型の変換や地域差を再現しません。

## コードとテスト

model.mjs が状態から結果を計算し、app.mjs が表とメッセージに反映します。

`node office/excel-exact-case-compare-lab/test.mjs` と `node office/excel-exact-case-compare-lab/ui-test.mjs` をリポジトリのルートで実行します。後者は簡易DOMを使った操作確認です。
