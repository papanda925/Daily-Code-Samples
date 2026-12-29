# Wordの表：行の分割と高さ

表の行がページをまたぐ原因と、固定行高で文字が隠れる原因を区別し、読みやすい印刷結果に整える。

[ブラウザーで体験](https://papanda925.github.io/Daily-Code-Samples/demos/word-table-row-pagination-lab/)

1. 残り3行分のページに5行の説明を置き、分割の許可と行高を変えてみましょう。
2. 条件を変えて「結果を比べる」を押す。
3. 結果カードを読み、元の記事の実際の操作と照らし合わせる。

Officeの再現ではなく、解説用の概念模型です。実機の表示や印刷は別途確認してください。

コード： [model](../../docs/demos/word-table-row-pagination-lab/model.mjs) ・ [画面処理](../../docs/demos/word-table-row-pagination-lab/app.mjs) ・ [HTML](../../docs/demos/word-table-row-pagination-lab/index.html)

テスト：`node office/word-table-row-pagination-lab/test.mjs`（リポジトリのルートから）
