# Excelの印刷範囲：画面と印刷対象

元のデータを消さず、保存した印刷範囲と今回の出力対象を切り替える。

[デモ](https://papanda925.github.io/Daily-Code-Samples/demos/excel-print-area-preview-lab/)

20行×10列の仮想シートです。印刷範囲の選択を表現し、実際の用紙サイズ、改ページ、非表示行、Excel印刷は再現しません。

- [model.mjs](../../docs/demos/excel-print-area-preview-lab/model.mjs)：条件から表示結果を作る。
- [app.mjs](../../docs/demos/excel-print-area-preview-lab/app.mjs)：ボタンの操作と表示を結び付ける。ロジックを分けると同じ条件をテストできる。
- [index.html](../../docs/demos/excel-print-area-preview-lab/index.html)：画面。

`node office/excel-print-area-preview-lab/test.mjs` でモデルを確認できます。
