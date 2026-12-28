# OneDriveのファイルオンデマンド：雲・緑チェック・削除の体験

一般記事の補助教材です。目的は、ネットに接続していないときに開けるファイルを見分け、端末の空き領域を増やす操作とファイル削除を区別することです。

## ライブデモ

[仕組みを体験する](https://papanda925.github.io/Daily-Code-Samples/demos/onedrive-files-on-demand-lab/)

実際のOneDrive、端末ファイル、ネット接続の設定は操作しません。12・120・8MBは架空の内容サイズです。同期は完了した場合を単純化し、ごみ箱・競合・待機中の処理を再現しません。

## 試す順番

1. 模擬ネットを切り、青い雲のしおりを開く。
2. 接続し直し、しおりを常時保持。そのあとネットを切り、開けることを確認。
3. 接続し直し、写真の空き領域を増やす。クラウド140MBのまま、端末の容量が120MB減ることを観察。
4. リセットして写真の削除を模擬。クラウドと端末の両方が120MB減る違いを観察。

## ソースと検査

- [HTML・レイアウト](../../docs/demos/onedrive-files-on-demand-lab/index.html)
- [状態遷移モデル](../../docs/demos/onedrive-files-on-demand-lab/model.mjs)：実機に接続せず、架空のファイルの状態と容量を更新します。
- [画面の操作](../../docs/demos/onedrive-files-on-demand-lab/app.mjs)：ボタンをモデルにつなぎ、変化を表示します。
- [モデルのテスト](test.mjs)：リポジトリ直下で `node --test windows/onedrive-files-on-demand-lab/test.mjs` を実行します。

ローカルで表示する場合はリポジトリのdocsを配信するHTTPサーバーを使用してください。外部ライブラリなし。モデル9件と画面の代用DOM3件を実行。画面の実ブラウザー描画・スマホ実機・GitHub Pagesの配信は未確認です。

## 出典

- [Microsoft公式：Windows版ファイルオンデマンド](https://support.microsoft.com/ja-jp/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows)
- [Microsoft公式：OneDriveアイコンの意味](https://support.microsoft.com/ja-jp/onedrive/what-do-the-onedrive-icons-mean)
