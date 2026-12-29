# Excel：数式表示・文字列・再計算

同じ見た目でも原因が異なる三つの状態を操作で比較する。

[デモ](https://papanda925.github.io/Daily-Code-Samples/demos/excel-formula-display-troubleshoot-lab/)

架空の固定2行の表を用いた概念教材です。数式パーサーやExcelを実行するものではありません。

- [model.mjs](../../docs/demos/excel-formula-display-troubleshoot-lab/model.mjs)：条件から表示結果を作る。
- [app.mjs](../../docs/demos/excel-formula-display-troubleshoot-lab/app.mjs)：ボタンの操作と表示を結び付ける。ロジックを分けると同じ条件をテストできる。
- [index.html](../../docs/demos/excel-formula-display-troubleshoot-lab/index.html)：画面。

`node office/excel-formula-display-troubleshoot-lab/test.mjs` でモデルを確認できます。
