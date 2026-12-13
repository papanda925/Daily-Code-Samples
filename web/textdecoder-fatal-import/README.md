# TextDecoder：不正UTF-8の置換と停止

## ライブデモ

[GitHub Pagesで試す](https://papanda925.github.io/Daily-Code-Samples/demos/textdecoder-fatal-import/)

ローカルでは `index.html` を開きます。最初の「末尾が欠けた例」の左はA�、右はTypeError。正規のU+FFFDを選ぶと左も右もA�。正常と空も比較できます。実ファイル・ネット通信は不要です。

Node.js v24.24.0のTextDecoderで、デモ内のJSのAPI5群と模擬DOM4条件を確認。実ブラウザー／Pages／読み上げは未測定です。

