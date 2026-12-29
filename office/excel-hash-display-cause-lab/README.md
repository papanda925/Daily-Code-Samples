# Excelの#####：列幅と負の時刻

同じ#####でも列幅不足と負の日時のどちらが原因か、表示を変えて判断する。

## ライブデモ

https://papanda925.github.io/Daily-Code-Samples/demos/excel-hash-display-cause-lab/

## 試す順番

狭い列から広い列へ切替。負の時刻だけ残った場合は数値形式で差を確認する。

標準的な1900日付システムを想定した概念模型です。実際のExcelの文字幅、日付システム、数値表示の丸め方は再現しません。

## コード

model.mjsは入力状態から結果を計算し、app.mjsは表とメッセージに反映します。実際のファイルには触れません。

リポジトリのルートで `node office/excel-hash-display-cause-lab/test.mjs` と `node office/excel-hash-display-cause-lab/ui-test.mjs` を実行します。後者は簡易DOMによる操作確認で実ブラウザーではありません。
