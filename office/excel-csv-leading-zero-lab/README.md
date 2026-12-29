# ExcelのCSV取り込み：先頭ゼロを守る

識別番号を文字列として取り込む場合と数値に変換する場合の違いを見分ける。

## ライブデモ

https://papanda925.github.io/Daily-Code-Samples/demos/excel-csv-leading-zero-lab/

## 試す順番

同じ00123と00007を文字列・数値として取り込む。数値を5桁表示にしても内部値が戻らないことを確かめる。

架空の5桁コードで型変換と見た目を比較する模型です。Excelの実際のCSV解析、Power Query、長桁の精度、保存形式は再現しません。

## コード

model.mjsは入力状態から結果を計算し、app.mjsは表とメッセージに反映します。実際のファイルには触れません。

リポジトリのルートで `node office/excel-csv-leading-zero-lab/test.mjs` と `node office/excel-csv-leading-zero-lab/ui-test.mjs` を実行します。後者は簡易DOMによる操作確認で実ブラウザーではありません。
