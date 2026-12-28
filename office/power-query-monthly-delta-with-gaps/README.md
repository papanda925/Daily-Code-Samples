# Power Queryで前月差を出す。2月がないとき、1月を前月にしない

前の行が本当に前月かを調べ、欠けた月を挟んだ誤差分を避ける。

## 実行方法

[sample.pq](sample.pq)。Windows版Excelの空のPower Queryで詳細エディターへ sample.pq を貼り、1月、3月、4月の出力を見ます。

## 期待結果

1月と3月の前月差は空欄。4月は180−135の45。同月重複はエラーとして止めます。

## 仕組みと変更実験

Date.AddMonths で暦の前月を作り、List.Zip で組にした前行の月と比較します。2月を追加して差分が変わることを観察します。

## 注意と検証

空欄を0と見なさず、月の抜けと元値の未確認を調べます。

本文の固定コードと照合済み。Excel Power Query上の実行は未確認。 実データ・認証情報は不要です。

- https://support.microsoft.com/ja-jp/excel/create-load-or-edit-a-query-in-excel-power-query
- https://learn.microsoft.com/ja-jp/powerquery-m/list-zip
- https://learn.microsoft.com/ja-jp/powerquery-m/table-fromrows
- https://learn.microsoft.com/ja-jp/powerquery-m/date-addmonths
