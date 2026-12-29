# Wordの目次：F9と更新範囲

目次の項目・ページ番号・相互参照が古い理由を見分け、必要なフィールドだけを正しく更新する。

[ブラウザーで体験](https://papanda925.github.io/Daily-Code-Samples/demos/word-field-update-f9-lab/)

1. 本文に見出しを追加した状態から、ページ番号だけ・目次全体・本文のフィールドという更新範囲を比べましょう。
2. 条件を変えて「結果を比べる」を押す。
3. 結果カードを読み、元の記事の実際の操作と照らし合わせる。

Officeの再現ではなく、解説用の概念模型です。実機の表示や印刷は別途確認してください。

コード： [model](../../docs/demos/word-field-update-f9-lab/model.mjs) ・ [画面処理](../../docs/demos/word-field-update-f9-lab/app.mjs) ・ [HTML](../../docs/demos/word-field-update-f9-lab/index.html)

テスト：`node office/word-field-update-f9-lab/test.mjs`（リポジトリのルートから）
