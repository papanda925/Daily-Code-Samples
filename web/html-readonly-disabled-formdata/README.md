# HTMLのreadonlyとdisabledをFormDataで比べる

## ライブデモ

[GitHub Pagesで試す](https://papanda925.github.io/Daily-Code-Samples/demos/html-readonly-disabled-formdata/)

`index.html` を開き、**受付番号を無効にする**を押します。受付番号の文字は見えるままですが、FormDataの一覧からは外れる想定です。もう一度押すと読み取り専用に戻ります。送信・保存・外部依存はありません。項目名のチェックも切り替えることで、readonlyでもnameがないと一覧に入らないことを比べられます。「控えのグループ全体を無効にする」でfieldset全体が無効になり、比較用の書式の版も項目一覧から消える想定です。項目数と理由を確認してください。

Node.js v24.24.0で実FormDataのコレクション4、模擬DOM／FormDataで5シナリオを確認。実ブラウザーのフォーム読み取り、フォーカス、読み上げ、Pagesは未確認です。


実際の画面用JavaScriptを模擬DOMで試す：`node web/html-readonly-disabled-formdata/test-live.mjs`（実ブラウザーのFormData(form)とは区別）。
