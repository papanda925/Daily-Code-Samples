# WebCodecs ImageDecoder：GIFのコマを番号で選ぶ

## ライブデモ

[GitHub Pagesで試す](https://papanda925.github.io/Daily-Code-Samples/demos/webcodecs-image-decoder-gif-frames/)

画面内の番号付き手順で、2コマ目→3コマ目→1コマ目と移り、番号と位置を確認します。実APIで同じ番号を選び直すと、模擬との違いを状態ラベルで確認できます。下の3枚は同梱GIFからPillowで事前に抽出した48×32のPNG参照画像です。現在の選択に枠を付けています。実APIが今その画像を復号したかは、Canvasの状態ラベルを確認してください。

`index.html` を開き、最初は模擬モードで1〜3コマ目を押します。安全なコンテキストでAPIとGIF形式に対応する端末は、実APIモードを選べます。ローカルで安全なコンテキストが必要なら、教材フォルダーで `python -m http.server 8000 --bind 127.0.0.1`、`http://127.0.0.1:8000/` で開きます。終了はCtrl+C。

図形から生成した48×32・3コマGIFを同梱。ffprobeでファイル構造を確認。Node.js v24.24.0の模擬DOM／注入ImageDecoderの7シナリオを確認しましたが、実WebCodecs・ブラウザーの描画は未検証です。ネットワーク通信・録画・実個人データなし。

配置：`docs/demos/webcodecs-image-decoder-gif-frames/index.html` と `web/webcodecs-image-decoder-gif-frames/README.md`。
