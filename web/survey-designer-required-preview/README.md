# 設問の作業台

## ライブデモ

[GitHub Pages](https://papanda925.github.io/Daily-Code-Samples/demos/survey-designer-required-preview/)

[練習用HTML](../../docs/demos/survey-designer-required-preview/index.html)を保存して開きます。回答を選ばないまま任意・必須を切り替え、「入力を試す」の文を比べます。狭い幅では編集とプレビューをボタンで切り替えます。通信、送信、保存は行いません。代替DOMで8経路を検査済み、実ブラウザーは未確認です。

目的・三段階の操作・任意と必須の比較・現在条件・再試験・初期化を追加。「同じ空欄で2条件を検査」では回答欄の複製を使ってrequiredだけを変え、ブラウザーのcheckValidityで比較します。現在の回答は変更しません。`node web/survey-designer-required-preview/test-live.mjs` で代替DOM上の実スクリプトを検査します。ネイティブの入力検査、読み上げは別途確認。
