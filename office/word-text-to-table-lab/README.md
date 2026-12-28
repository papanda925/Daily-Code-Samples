# タブは列、改行は行になる

[ライブデモ](https://papanda925.github.io/Daily-Code-Samples/demos/word-text-to-table-lab/)

目的：文字列の区切りを見分け、意図した行・列の表に変換する考え方を体験する。

架空の発注一覧を使う模擬教材です。Wordの実機ではなく、単純な文字列分割の結果を表示します。

## 試す順番

1. タブ区切りを選択して4行3列を確認。
2. 空白区切りをタブで変換して1列になることを確認。
3. カンマ区切りにして区切りの選び方を比べる。

## ソース・検査

- [画面](../../docs/demos/word-text-to-table-lab/index.html)・[表示処理](../../docs/demos/word-text-to-table-lab/app.mjs)・[計算モデル](../../docs/demos/word-text-to-table-lab/model.mjs)
- [テスト](test.mjs)：リポジトリ直下の `node --test office/word-text-to-table-lab/test.mjs` で確認します。
- モデル4件・画面配線の代用DOM1件を実行しました。画面配線テストは `node --test office/word-text-to-table-lab/ui-test.mjs` で確認できます。
- 実際のOffice製品の操作、ブラウザー実描画・スマホ実機・Pages配信は未確認です。

[Microsoft公式の説明](https://support.microsoft.com/en-gb/word/convert-text-to-a-table-or-a-table-to-text?nochrome=true)
