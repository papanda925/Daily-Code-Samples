# 通信の復旧と秘密の保護を別々に読む

[教材を開く](https://papanda925.github.io/Daily-Code-Samples/demos/telecom-outage-secrecy-notice-lab/)

架空の通信事業者のお知らせを、通信の利用状態と情報の調査結果の二軸に整理する。

1. 通話を「障害」から「復旧」に変え、情報の調査表示が変わらないことを確認。
2. 相手先だけを「対象外と確認」に変え、時刻は調査中のままにする。
3. 時刻を「漏えい確認」に変えて、通信は復旧していても情報の影響が残ることを確認。

架空のお知らせの整理です。実際の事故・法的報告要否の判定、通信履歴の取得はしません。

ローカルの静的サーバーで開く。検査はリポジトリから `node concepts/telecom-outage-secrecy-notice-lab/test.mjs` と `node concepts/telecom-outage-secrecy-notice-lab/test-ui.mjs`。
