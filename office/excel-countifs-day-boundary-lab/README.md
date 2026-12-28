# 当日分の受付は何件？

[ライブデモ](https://papanda925.github.io/Daily-Code-Samples/demos/excel-countifs-day-boundary-lab/)

目的：同じ日時データで終了条件を変え、深夜の記録が漏れたり翌日が混ざったりする理由を理解する。

架空の6件の受付記録を数える模擬教材です。Excelの数式自体を実行するものではありません。

## 試す順番

1. 当日以下を選び、午前0時だけ数えることを確認。
2. 23:59:59以下で小数秒を取りこぼすことを確認。
3. 翌日未満で当日の4件が残る理由を比較。

## ソース・検査

- [画面](../../docs/demos/excel-countifs-day-boundary-lab/index.html)・[表示処理](../../docs/demos/excel-countifs-day-boundary-lab/app.mjs)・[計算モデル](../../docs/demos/excel-countifs-day-boundary-lab/model.mjs)
- [テスト](test.mjs)：リポジトリ直下の `node --test office/excel-countifs-day-boundary-lab/test.mjs` で確認します。
- モデル5件・画面配線の代用DOM1件を実行しました。画面配線テストは `node --test office/excel-countifs-day-boundary-lab/ui-test.mjs` で確認できます。
- 実際のOffice製品の操作、ブラウザー実描画・スマホ実機・Pages配信は未確認です。

[Microsoft公式の説明](https://support.microsoft.com/ja-jp/excel/functions/countifs-function)
