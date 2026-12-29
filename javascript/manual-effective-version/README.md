# 案件日と部門で、マニュアルの参照版を選ぶ
`node verify.mjs` を実行。Node.js 24.24.0で11件確認。実規程を扱わず、構造化済みの架空メタデータを読みます。PDFや自然文解釈、モデル呼出、通信・書き込みはありません。開始日は含み、終了の目印はその日を含まない endBefore 方式です。改訂日は説明用で、優先順位には使いません。

`prompt.txt` は未実行のAI向け練習例で、コードの検査をモデル試験と扱わないでください。実際の規程の移行条件・例外・権限は正式な文書と発行元で確認します。


[ライブデモ](https://papanda925.github.io/Daily-Code-Samples/demos/manual-effective-version/)。改訂日ではなく、正式状態・適用期間・対象部門を比べます。

検査：リポジトリのルートで `node javascript/manual-effective-version/test-live.mjs`。
架空資料の構造化データを照合する教材です。AIやPDFの読み取り、外部送信、実規程の判断は行いません。
