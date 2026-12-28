# Power QueryのTable.Groupで、請求を集計しても明細を残す

取引先ごとの請求金額と件数を出し、集計行に元の明細表を添える。

## 実行方法

[sample.pq](sample.pq)。Windows版Excelの空のPower Queryを開き、詳細エディターへ sample.pq を貼ります。A商事の明細セルの Table を開きます。

## 期待結果

A商事は20,000円・2件、B工業は20,000円・2件、C物産は9,500円・1件です。A商事の明細は請求001と003。

## 仕組みと変更実験

Table.Group の各集計に各グループ自身を返す each _ を置きます。A商事の一明細の金額を変え、合計と内訳を照合します。

## 注意と検証

集計の行と明細を展開した行を同じ表のまま合算しないでください。明細の確認後は元の集計表示へ戻ります。

本文の固定コードと照合済み。Excel Power Query上の実行は未確認。 実データ・認証情報は不要です。

- https://support.microsoft.com/ja-jp/excel/create-load-or-edit-a-query-in-excel-power-query
- https://learn.microsoft.com/ja-jp/powerquery-m/table-group
- https://learn.microsoft.com/ja-jp/powerquery-m/table-expandtablecolumn
- https://learn.microsoft.com/ja-jp/powerquery-m/table-sort
