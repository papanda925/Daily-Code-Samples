# Excelの「00123」は数値か文字列か。VBAのTextとValue2で見分ける

画面で同じ00123でも、数値をゼロ埋めしたセルと、文字列で持つセルを区別する。

## 実行方法

[sample.txt](sample.txt)。Windows版Excelの新規練習ブックの標準モジュールに sample.txt を貼り、CompareDisplayedId を実行します。コードが別の新規ブックを作ります。

## 期待結果

A1は見た目00123で値123（数値）、A2は見た目も値も00123（文字列）。元の業務ブックには保存しません。

## 仕組みと変更実験

Textは表示、Value2は値を読むため、照合にはValue2と型を使います。新規ブックで列幅を変えて表示だけがどう変わるかを確認します。

## 注意と検証

実際の管理番号を使わず、許可されたExcelだけで試します。見た目だけを照合キーにしません。

本文の固定コードと照合済み。Excel VBA実行は未確認。 実データ・認証情報は不要です。

- https://support.microsoft.com/en-us/office/vba/find-help-on-using-the-visual-basic-editor
- https://support.microsoft.com/ja-jp/excel/work-with-vba-macros-in-excel-for-the-web
- https://learn.microsoft.com/ja-jp/office/vba/api/excel.range.text
- https://learn.microsoft.com/ja-jp/office/vba/api/excel.range.value2
- https://learn.microsoft.com/ja-jp/office/vba/api/excel.workbooks.add
