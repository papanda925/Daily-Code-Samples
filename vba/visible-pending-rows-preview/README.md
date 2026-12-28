# Excel VBAで、フィルター後に見えている未提出者だけを数える

Excelのフィルターで表示中かつ未提出のうち、確認欄が空の行を一覧に出す。書込みはしない。

## 実行方法

[sample.txt](sample.txt)。WindowsデスクトップExcelの新規練習ブックに「抽出練習」シートを作ります。A1:C1は「番号」「提出状況」「確認欄」。A2:A6にP101〜P105、B2:B6に未提出・提出済・未提出・未提出・提出済を順に入力します。C4だけ「連絡済」、ほかのC列は空欄にします。B列の「未提出」だけをフィルターで表示し、標準モジュールに sample.txt を貼って PreviewFollowUp を実行し、イミディエイトウィンドウを開きます。

## 期待結果

P101とP104（C2とC5）が候補です。P103のC4は連絡済なので入りません。C5に数式 ="" を入れた追加試験では、C5も候補に入りません。表示中のAセルにエラー値を入れた場合は候補を出さず止まります。

## 仕組みと変更実験

SpecialCells の可視セルだけを読み、IsEmpty と HasFormula を使い、本当の空セルと空文字に見える数式を区別します。

## 注意と検証

シート名、A:C列の非表示、番号セルのエラーを確認。不許可のマクロを有効にしません。

本文の固定コードと照合済み。Excel VBA実行は未確認。 実データ・認証情報は不要です。

- https://support.microsoft.com/en-us/office/vba/find-help-on-using-the-visual-basic-editor
- https://support.microsoft.com/ja-jp/excel/work-with-vba-macros-in-excel-for-the-web
- https://learn.microsoft.com/ja-jp/office/vba/api/excel.range.specialcells
- https://learn.microsoft.com/ja-jp/office/vba/api/excel.range.areas
- https://learn.microsoft.com/ja-jp/office/vba/api/excel.range.hasformula
