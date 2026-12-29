# Excelの可視セル：非表示行を含むコピーと比較

画面に見えている行と、コピー対象に選んだ行の違いを理解し、案件IDと件数で確認する。

## ライブデモ

https://papanda925.github.io/Daily-Code-Samples/demos/excel-visible-cells-copy-lab/

## 操作

営業だけ表示し、全範囲を対象にした場合と可視セルだけを選んだ場合を比較。総務へ切り替え、案件IDと件数を見比べる。

非表示を明示して二つのコピー対象を比べる模擬表です。実際のフィルター、手動非表示、テーブル、Web版のコピー挙動は条件により異なります。元データや実ファイルは変更しません。

## コードとテスト

モデルは選択された条件から結果を計算し、app.mjsが結果を表とメッセージに出します。モデルと画面の責務を分けることで、表示を変えても結果の計算を検査できます。

リポジトリのルートで `node office/excel-visible-cells-copy-lab/test.mjs` と `node office/excel-visible-cells-copy-lab/ui-test.mjs` を実行します。後者は簡易DOMであり、実際のブラウザーの表示検査ではありません。
