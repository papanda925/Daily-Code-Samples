# 画像を縮小するとOCRはどう変わる？｜Tesseract.js

ブラウザー上で架空の英語ラベルを作り、縮小率を変えた画像と元画像のOCR結果を比べる教材です。画像をぼかす処理やアップロードは行いません。JavaScriptライブラリーの使い方と、OCR結果の読み方を学びます。

## ライブデモ

[縮小率を変えてOCR結果を比較する](https://papanda925.github.io/Daily-Code-Samples/demos/tesseract-image-quality/#live)

## まず試す

1. デモを開き、初期値の **25** のまま「実行」を押します。
2. 画面の原画像と縮小画像、結果欄の「元画像」「縮小画像」を見比べます。原画像に描く文字は **ORDER 1058 / TOTAL 42** です。
3. 入力を **100** に変えて再実行します。同じ寸法どうしになるため、縮小の差がない基準です。
4. 差が見えなければ **12** を試します。認識結果はブラウザーやフォント、モデルのロード状態によって変わり得るため、特定の誤読文字を正解として決めません。

縮小率は8〜100%に制限されます。0、空欄、数値でない値は既定の25%になり、範囲外の数値は範囲内に丸められます。Canvasの幅・高さは整数になるため、設定した率から計算する理論値と1ピクセル程度ずれる場合があります。

## 実装ファイル

- 公開ページ：[index.html](../../docs/demos/tesseract-image-quality/index.html)
- 共通ランナー：[daily.js](../../docs/demos/browser-library-labs/daily.js)
- 教材ID：Daily Code 04
- 対応記事：Blog-Ideas 20261129-68-90

## 仕組み

デモはCanvasに白地・黒字の360×85ピクセル画像を描きます。指定された率で別のCanvasへdrawImage()し、原画像と縮小画像を同じ英語ワーカーへ順に渡してrecognize()を呼びます。2つの文字列を結果欄に出した後、finallyでワーカーをterminate()します。

### 1か所変えて比べる

25%、100%、12%と順に変え、縮小率だけが違う状態を比べます。文字の高さ、コントラスト、傾きも同時に変えると、差が生じた理由を切り分けられません。

## うまく動かないとき

- **「実行できませんでした」と出る**：外部CDNへの通信が必要です。ブラウザーの開発者ツールで esm.sh と cdn.jsdelivr.net の失敗を確認してください。社内プロキシや拡張機能が通信を遮断する場合があります。
- **元画像も読めない**：描画フォントと英語モデルの組み合わせによる結果です。100%を比較基準にし、認識結果を固定の正解と見なさないでください。
- **25%と100%で同じ結果になる**：両方の画像をモデルが読めた状態です。12%まで縮めるか、画面上の画像寸法を比較します。
- **図が表示されない**：Mermaidの描画はOCRとは別の処理です。画面の「図のソースを見る」から流れを確認できます。

## 仕事で使うなら

帳票をOCRにかける前に縮小率を変えた代表画像を比べると、保存や転送で文字が小さくなりすぎていないかを調べられます。実務では解像度だけでなく、傾き、明るさ、圧縮、フォント、認識言語も影響します。条件は一つずつ変更し、重要な金額や番号は元画像や別の確認方法と照合してください。OCR結果だけを根拠に支払額や本人情報を自動確定する用途には使えません。

## 実行環境・外部通信・プライバシー

Tesseract.js本体はesm.sh、ワーカーは6.0.1固定のjsDelivrから読み込みます。公式のブラウザー向け手順によると、Web WorkerがWebAssemblyのOCRコアと言語データもCDNから取得します。初回はネットワークが必要です。言語データのキャッシュ設定は既定で有効です。Tesseract.jsのライセンスはApache License 2.0です。

このデモはページ内で架空文字画像を生成します。画像選択、ファイル入力、カメラ、サーバーへの画像送信はありません。一方、外部CDNから取得したJavaScript・WASM・英語言語データをブラウザーで実行します。ページの全通信先とブラウザー内の保存データは監査していません。機密画像を扱う場合は、組織の承認済み環境で検証してください。

## 公式資料

- [Tesseract.js 6.0.1 API：createWorker / recognize / terminate](https://github.com/naptha/tesseract.js/blob/v6.0.1/docs/api.md)
- [Tesseract.js 6.0.1 画像入力形式](https://github.com/naptha/tesseract.js/blob/v6.0.1/docs/image-format.md)
- [Tesseract.js 6.0.1 ブラウザーでのCDN構成](https://github.com/naptha/tesseract.js/blob/v6.0.1/docs/local-installation.md)
- [Tesseract.js 6.0.1 FAQ：PDFなど](https://github.com/naptha/tesseract.js/blob/v6.0.1/docs/faq.md)
- [Tesseract.js 6.0.1 package.json：版・ライセンス](https://github.com/naptha/tesseract.js/blob/v6.0.1/package.json)
- [Tesseract.js 6.0.1 LICENSE：Apache-2.0](https://github.com/naptha/tesseract.js/blob/v6.0.1/LICENSE.md)

## ブログ記事との対応

Blog-Ideasの20261129-68-90では、縮小率を変える観察、Tesseract.jsのワーカー、実務上の誤読確認を解説します。このREADMEと公開HTMLが操作方法と教材の完全版です。記事は最小コードと原理を示します。

## 検証

HTMLの操作名・入力欄・設定ID（4）・デモURLを実装と照合し、Mermaid設定JSONとOCR関数の構文を静的確認しました。OCR実行、Tesseract.js・CDNの実ロード、Mermaid描画、GitHub Pages上の実画面・ブラウザー操作は未確認です。公開個別URLをこのブラウザーで開くと403「Forbidden. Calls to this URL are not allowed.」が返りました。これはこの実行環境での結果であり、GitHub Pages全体の稼働状態を示すものではありません。
