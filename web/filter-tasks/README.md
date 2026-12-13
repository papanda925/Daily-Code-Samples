# 会議の準備、あと何が残ってる？

## ライブデモ

[未完了の一覧を試す](https://papanda925.github.io/Daily-Code-Samples/demos/filter-tasks/)

「資料を印刷する」を完了にすると、結果は残り2件になります。元の一覧には項目が残っています。チェックを外すと結果へ戻ります。すべてチェックすると残り0件です。チェックは保存・送信しません。

## 仕組み

`tasks.filter(task => !task.done)` で、完了していない作業だけを取り出します。元の3件は削除せず、画面に出す一覧を毎回作り直します。

[実装ファイル](../../docs/demos/filter-tasks/index.html) の JavaScript で、チェックの変更を受けて完了状態を更新し、残った作業を表示しています。ローカルで試す上では、HTML をブラウザーで開くだけです。

元の JavaScript を代替 DOM で動かし、3項目の全8通りで件数、一覧、全完了の表示を確認しました。公開先の実機確認は別です。

[ECMAScript の Array.prototype.filter](https://tc39.es/ecma262/multipage/indexed-collections.html#sec-array.prototype.filter)
