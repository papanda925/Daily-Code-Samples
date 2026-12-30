# 船と陸の受領記録を照合する練習

[教材を開く](https://papanda925.github.io/Daily-Code-Samples/demos/ship-shore-receipt-lab/)

架空の備品メモA-17の版と返事を照合し、送信・受領・処理の違いを区別する。

1. 陸は第1版を受領していても、返事が未着なら船は受領未確認。
2. 通信を戻し、照合済みを選んで船の記録を確認。
3. 船の版を第2版に変え、古い版の返事を流用できないことを確かめる。

航行や緊急連絡には使いません。実際のメッセージ送信・再送は行いません。

ローカルの静的サーバーで開く。検査はリポジトリから `node concepts/ship-shore-receipt-lab/test.mjs` と `node concepts/ship-shore-receipt-lab/test-ui.mjs`。
