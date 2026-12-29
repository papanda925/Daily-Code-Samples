# 月末の提出フォルダーを GNU diff -qr で見比べる

Debian GNU/Linux 13、GNU diffutils 3.10、Bash 5.2.37で確認。ここで `bash compare.sh` を実行します。管理者権限は不要です。

- fixtures/previous と fixtures/copy は同じ内容。0。
- fixtures/current にだけある注記、fixtures/previousにだけある注記、両方のsummary.txtの差を表示。1。
- fixtures/missing は存在しない比較先。標準エラーにエラー、終了コード2。

対象はすべて架空。スクリプトはファイルを変更・コピー・同期しません。表示される exit= は各diffの終了コードで、compare.sh全体の終了値とは別です。

## ブラウザーで先に試す

[比較結果の練習](https://papanda925.github.io/Daily-Code-Samples/demos/month-end-folder-diff/)では、実行済みの3例から比較先を選び、標準出力・標準エラー・終了コードを比べられます。GNU diff自体はブラウザーで実行しません。実際に動かすには上記の `bash compare.sh` を使います。

`node ubuntu/month-end-folder-diff/test.mjs`（リポジトリのルートから）で結果表示の模擬DOM検査もできます。
