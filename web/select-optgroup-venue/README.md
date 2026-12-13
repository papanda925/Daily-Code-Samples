# select / optgroup：候補を見出しで分け、ひと区分を休止する

架空の説明会で、「現地参加」の候補だけを休止します。現在の選択と、送信に使われる値を別々に表示します。

## ライブデモ

https://papanda925.github.io/Daily-Code-Samples/demos/select-optgroup-venue/


## まず試す

1. [index.html](../../docs/demos/select-optgroup-venue/index.html) を保存し、JavaScriptを有効にしたブラウザーで開く。外部ライブラリもサーバーも不要です。
2. 「見本ホール A」のまま〈現地参加を休止する〉を押す。選択状態にホールAが残る場合でも、無効な候補は送信項目に入らず、「項目なし」と出るのが期待結果です。
3. 「ライブ配信」へ変更すると、`venue = stream` が出ます。先に現地参加を再開して、ホールAを変更していなければ、同じ候補が送信候補に戻ることも確認できます。

## ここを見る・1か所変える

- 見出しは `optgroup.label`、選べる値はそれぞれの `option.value`。区分の見出し自体は送信候補ではありません。
- `group.disabled` は現地参加だけを無効化します。`selectedOptions` に値が残っても、送信項目は `FormData` で別に確認します。
- 狭い画面は上下配置で、タップしやすい標準の選択欄を用意しました。キーボードはTabで選択欄とボタンへ移ります。選択画面の表示や読み上げは端末で異なります。
- 実用では、無効化で使えなくなった選択をそのまま受付成功と扱わず、選び直す案内を出します。受け取り側でも受付可否を確認します。

## 安全と確認範囲

架空の選択肢のみ。通信、予約、保存、外部素材なし。ブラウザーから実際にフォームを送らないよう、コードとCSPで止めます。Node.js v24.24.0の模擬DOMで8件、HTMLを静的に2項目確認。ネイティブの選択保持、ブラウザーのFormData・キーボード・スマホ、Pages・WordPressは未実測です。

公式標準：[optgroup](https://html.spec.whatwg.org/multipage/form-elements.html#the-optgroup-element)・[送信項目の組み立て](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#constructing-the-entry-list)。

正式配置：`docs/demos/select-optgroup-venue/index.html` と `web/select-optgroup-venue/README.md`。
