# 外部キーの違反を見つける

二表の外部キー違反をJavaScriptで模擬。SQLiteそのものではありません。sample.sqlは新規メモリDB用の実SQLです。

[ライブ教材](https://papanda925.github.io/Daily-Code-Samples/demos/sqlite-foreign-key-check-lab/)

- [HTMLとJavaScript](../../docs/demos/sqlite-foreign-key-check-lab/index.html)
- 操作は教材内の番号に従ってください。外部通信・保存・実データの変更なし。
- 検査：`node mock.cjs ../../docs/demos/sqlite-foreign-key-check-lab/index.html test.cjs`。模擬DOMの操作と表示状態を確認します。実ブラウザーの描画や位置の測定とは異なります。
- [SQLite練習用SQL](sample.sql)：新しいメモリ内データベースで試してください。
