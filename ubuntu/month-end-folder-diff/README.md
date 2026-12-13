# 月末の提出フォルダーを GNU diff -qr で見比べる

Debian GNU/Linux 13、GNU diffutils 3.10、Bash 5.2.37で確認。ここで `bash compare.sh` を実行します。管理者権限は不要です。

- fixtures/previous と fixtures/copy は同じ内容。0。
- fixtures/current にだけある注記、fixtures/previousにだけある注記、両方のsummary.txtの差を表示。1。
- fixtures/missing は存在しない比較先。標準エラーにエラー、終了コード2。

対象はすべて架空。スクリプトはファイルを変更・コピー・同期しません。表示される exit= は各diffの終了コードで、compare.sh全体の終了値とは別です。
