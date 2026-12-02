# PDFのページと表示倍率を切り替える｜PDF.js

ブラウザー内で作成した2ページの架空PDFを、PDF.jsで描画し直す。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/pdfjs-page-scale/ （Pages・ブラウザー動作未確認）
- [HTML](../../docs/demos/pdfjs-page-scale/index.html)
- [JavaScript](../../docs/demos/pdfjs-page-scale/app.js)

## 実行環境
現代的なブラウザー。依存版 4.10.38 の外部CDN通信が必要。HTMLとapp.jsを同じフォルダーに置き、必要なら python3 -m http.server 8000 --bind 127.0.0.1 を実行して http://127.0.0.1:8000/ を開く。終了はCtrl+C。個人情報や権限は不要。

## 操作
表示更新を押し、2ページ目へ切り替える。倍率1.5を選び再度更新する。

## 期待結果
ページ番号の文字が変わり、倍率1.5ではCanvasの幅・高さが1.5倍になる。

## 仕組み
pdf-libで2ページのPDFをメモリー上に生成。PDF.jsのgetDocument、getPage、getViewport、renderでCanvasへ描画する。

PDFのページ寸法と画面に割り当てる画素数は同じものではない。倍率を変更してもPDFファイルの内容は変わらない。描画処理は非同期であるため、完了まで操作ボタンを無効にして同じCanvasへの同時描画を避ける。PDF.jsのワーカーも本体と同じ版に固定する。ファイルアップロードは受け付けず、生成した短いASCII文字のみを使用する。

## 応用
帳票閲覧UIの試作。外部PDFの閲覧や本番利用では最新版、安全な入力処理、アクセシビリティを別途確認する。

## 検証・切り分け
CDNとConsole、ファイル配置を確認する。通信制限を回避しない。期待結果は設計上の値で実測ではない。構文検査は app.jsをapp.mjsへコピーして node --check app.mjs。生成時の静的確認のみ。公式資料のAPI照合、依存ライセンス・配信版の最終確認、Node構文、実ライブラリ、CDN実ロード、Pages、スマホ、WordPressは最終審査で確認する。

## 出典
- https://mozilla.github.io/pdf.js/examples/
依存URL：https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs
