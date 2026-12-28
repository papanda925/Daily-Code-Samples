# Power Queryの請求集計で、「0円」と「金額未確認」を分ける

請求の未確認金額を0円へ変えず、確定明細と要確認明細を別に取り出す。

## 実行方法

[sample.pq](sample.pq)。Windows版Excelで空のPower Queryを作り、詳細エディターに sample.pq の全文を貼ります。返ったレコードの集計と二つのテーブルを開きます。

## 期待結果

確定3件、要確認1件、確定合計20,500円。0円のINV-04は確定、未確認のINV-02は要確認です。

## 仕組みと変更実験

半角整数9桁の例から try へ渡し、結果と理由を別に保存します。0を空欄に変えて件数を見比べます。

## 注意と検証

桁区切り・全角・小数はこの練習の入力規則外です。自動補正せず、理由を見ます。

本文の固定コードと照合済み。Excel Power Query上の実行は未確認。 実データ・認証情報は不要です。

- https://support.microsoft.com/ja-jp/excel/create-load-or-edit-a-query-in-excel-power-query
- https://learn.microsoft.com/en-us/power-query/error-handling
- https://learn.microsoft.com/en-us/powerquery-m/number-fromtext
