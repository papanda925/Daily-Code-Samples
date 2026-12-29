# Excelの名前定義：ブックとシート

同じ名前を使った数式の結果がシートごとに違う理由を見つけ、正しい参照先に直せるようになる。

[ブラウザーで体験](https://papanda925.github.io/Daily-Code-Samples/demos/excel-name-scope-lab/)

1. シートを切り替え、ローカル名の有無を変えると、同じ数式がどの値を使うか予想してみましょう。
2. 条件を変えて「結果を比べる」を押す。
3. 結果カードを読み、元の記事の実際の操作と照らし合わせる。

Officeの再現ではなく、解説用の概念模型です。実機の表示や印刷は別途確認してください。

コード： [model](../../docs/demos/excel-name-scope-lab/model.mjs) ・ [画面処理](../../docs/demos/excel-name-scope-lab/app.mjs) ・ [HTML](../../docs/demos/excel-name-scope-lab/index.html)

テスト：`node office/excel-name-scope-lab/test.mjs`（リポジトリのルートから）
