# 選んだ画像のサイズを送信前に見る｜File API

画像を送る前に、ファイル名・バイト数・プレビューを確認する教材です。ブラウザー標準の File API と Blob URL を使い、画像をサーバーへアップロードせずページ内で表示します。

## ライブデモ

[画像の選択とサイズ表示を試す](https://papanda925.github.io/Daily-Code-Samples/demos/file-image-preview/#live)

## 操作

1. ページで「実行」を押すとファイル選択欄が表示されます。
2. 端末にある画像を1つ選びます。ファイル名とバイト数、プレビューが表示されます。
3. 別の画像を選び直して表示を比較します。
4. 実装を確認する場合は [デモHTML](../../docs/demos/file-image-preview/index.html) と [共通ランナー](../../docs/demos/browser-library-labs/daily.js) を開きます。

## 何を観察するか

- bytesはファイルの正確なサイズです。KB/MB表示へ変換する場合も元値を保持し、閾値判定はバイト数で行います。
- 容量と画像の幅・高さは別の値です。この教材はFile.sizeを表示し、寸法のデコードや制限判定はしません。
- file input のaccept="image/*"は選択画面へのヒントであり、ファイルの真正性や安全性を保証しません。

## 実装の要点

選択欄のfiles[0]からFileを取得し、File.sizeとFile.nameを表示します。URL.createObjectURL(file)で一時的なローカルURLを作り、img.srcへ設定します。再選択時とデモ終了時にURL.revokeObjectURL()を呼び、不要なURL参照を解放します。空欄では古いプレビューを消します。

## 安全とプライバシー

このデモはファイルを送信しません。個人写真や機密画像を使う必要はありません。実務では画像の種類・寸法・容量をクライアントでも案内できますが、信頼できない入力です。サーバー側でサイズ、形式、デコード可能性、認可を再検証し、必要な保存・マルウェア対策を行ってください。大きな画像を選ぶと端末メモリーを使います。

## 検証状況

ソースの静的照合で確認: HTMLの#live/#input/#run、設定ID 51、runnerのfile入力、image/*、File.name/size、Blob URLの作成と再選択/終了時のrevoke処理が対応しています。HTMLに実機動作の自動テストはありません。

未確認: GitHub Pagesでのブラウザー実操作、ブラウザー別の画像デコード、支援技術による操作、通信キャプチャ。Pagesの反映状態は本環境から取得できませんでした。コードは個人ファイルを送信しません。Mermaidの図表示には外部CDN通信が発生します。

## 参照資料

- [MDN: File API](https://developer.mozilla.org/en-US/docs/Web/API/File_API)
- [MDN: Blob.size](https://developer.mozilla.org/en-US/docs/Web/API/Blob/size)
- [MDN: URL.createObjectURL()](https://developer.mozilla.org/en-US/docs/Web/API/URL/createObjectURL_static)
- [MDN: URL.revokeObjectURL()](https://developer.mozilla.org/en-US/docs/Web/API/URL/revokeObjectURL_static)
- [WHATWG File API](https://w3c.github.io/FileAPI/)
- [Mermaid 11.12.2 MIT License](https://github.com/mermaid-js/mermaid/blob/mermaid%4011.12.2/LICENSE)
