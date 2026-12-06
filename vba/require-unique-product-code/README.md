# 台帳の品番を一件に特定できるか確認する

Windowsデスクトップ版Excelで、練習用の6行の台帳を調べます。検索の最初の一件へ飛ぶ代わりに、一致を数えて0件・1件・複数を分けます。書き込み・送信は行いません。

## 試す手順

1. 空の練習ブックに「練習」シートを作る。A1を「品番」とし、A2:A6は順に AB-101、AB-103、AB-101、AB-1010、ab-101。
2. 標準モジュールへ [sample.txt](sample.txt) の全文を貼る。イミディエイトウィンドウ（Ctrl+G）を開き、CheckUniqueProductCodeを実行する。
3. 最初は「複数：A2, A4」。A4を変えると「1件：A2」。さらにA2を別品番にすると「0件」。どの場合もセルを変更しない。

## 仕組みと注意

Value2で読み、文字列の種類を確認してからStrCompで大文字小文字も区別します。比較前に空白を消す処理や数値を文字列へ変換する処理は入れていません。A3にエラー値があれば照合を途中で中止します。練習シート名と範囲を確認し、本番データや実品番を使わないでください。

掲載表の0・1・複数件を別のコードで手順どおり再計算しました。Excel VBAの実機実行は未確認です。マクロが許可されていない環境は変更しません。

- [Microsoft StrComp 関数](https://learn.microsoft.com/en-us/office/vba/language/reference/user-interface-help/strcomp-function)
- [Microsoft Excel Range.Value2](https://learn.microsoft.com/en-us/office/vba/api/excel.range.value2)
