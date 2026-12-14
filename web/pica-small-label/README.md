# Pica：縮めたラベルの細い輪郭

## ライブデモ

[GitHub Pagesで試す](https://papanda925.github.io/Daily-Code-Samples/demos/pica-small-label/)


[デモのレビュー用HTML](../../docs/demos/pica-small-label/index.html)。実際に開くには同梱フォルダーのHTML、app.js、vendorを同じ構造で保存してブラウザーで開く。64pxで開始し、96/48pxへ切り替えてAB12と縦線を比べる。入力は自作RGBA、外部送信・保存なし。ブラウザー実機未確認。

`node web/pica-small-label/verify.cjs`：同一のロジックをNodeで検査。3サイズにおける寸法、画素の違い、透明度、原本維持、未対応幅拒否。V8による実行結果13/13。

Pica 9.0.1（最新とは扱わない）の作者配布版、固定Git fcfeef11a7faf612b280e9a85a4dd260f70e5faa。依存MITの通知をvendor/LICENSES.txtに同梱。作者の配布バンドル自体は変更していない。
