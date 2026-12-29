# Excelのセル内改行：SUBSTITUTEとCLEAN

LFだけを削除・空白へ置換する処理と、タブなどの制御文字も除く処理を比べる。

## ライブデモ

https://papanda925.github.io/Daily-Code-Samples/demos/excel-cell-linebreak-clean-lab/

## 試す順番

改行だけの例からタブ・CRLFを含む例へ切り替え、残った制御文字の記号を比べる。

LF、CR、タブとASCII制御文字0〜31だけを再現する模型です。Excel実機の表示や全Unicode不可視文字は再現しません。

## テスト

model.mjsは条件から結果を計算し、app.mjsで文字列と結果を表示します。

`node office/excel-cell-linebreak-clean-lab/test.mjs` と `node office/excel-cell-linebreak-clean-lab/ui-test.mjs` をルートで実行します。後者は簡易DOMでの操作確認です。
