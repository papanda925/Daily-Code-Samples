# 開発と本番の認証情報を分ける練習

[教材を開く](https://papanda925.github.io/Daily-Code-Samples/demos/credential-scope-revocation-lab/)

同じ認証情報と環境別の認証情報で、古い情報を無効にした場合の影響を比べる。

1. 共用・古い情報有効のまま、本番でも通る範囲を確認。
2. 古い情報を無効にし、まだ切り替えていない処理の状態を見る。
3. 環境別に切り替えて、本番処理が別の情報を使う違いを確認。

架空の認証ラベルだけを使います。実際の認証情報・設定変更・通信はありません。環境間のアクセスも分離済みという仮定です。

ローカルの静的サーバーで開く。検査はリポジトリから `node concepts/credential-scope-revocation-lab/test.mjs` と `node concepts/credential-scope-revocation-lab/test-ui.mjs`。
