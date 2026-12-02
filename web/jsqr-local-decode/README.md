# 生成QRコードの文字列を読み取る｜jsQR

架空の文字列からQRコードを生成し、通常と白黒反転で画像から読み取る。カメラは使わない。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/jsqr-local-decode/ （Pages・ブラウザー動作未確認）
- [HTML](../../docs/demos/jsqr-local-decode/index.html)
- [JavaScript](../../docs/demos/jsqr-local-decode/app.js)

## 実行環境
現代的なブラウザー。依存版 1.4.0 の外部CDN通信が必要。HTMLとapp.jsを同じフォルダーに置き、必要なら python3 -m http.server 8000 --bind 127.0.0.1 を実行して http://127.0.0.1:8000/ を開く。終了はCtrl+C。個人情報や権限は不要。

## 操作
通常で生成して読み取る。白黒反転をオンにして再度実行する。

## 期待結果
正常に復号できればDEMO-001を表示する。失敗時は読取不可と表示する。

## 仕組み
qrcode-generatorでセル行列を生成し、Canvasへ描画する。getImageDataでRGBAを取り出し、jsQRのinversionAttemptsで通常・反転を試す。

QRコードの生成は文字列から画像パターンを作る処理、復号は画像から文字列を得る逆向きの処理である。Canvasの画素は赤・緑・青・アルファの4成分で表現される。周囲に白い余白を確保して生成する。白黒反転時は背景とセルの色を入れ替えるが、元の文字列は変わらない。復号結果が元と一致したときに成功と表示する。実際の印刷・照明・カメラでの読取性能は未検証。

## 応用
コード読取の処理を理解する。認証用QRや個人情報、実際のURLを扱わない。

## 検証・切り分け
CDNとConsole、ファイル配置を確認する。通信制限を回避しない。期待結果は設計上の値で実測ではない。構文検査は node --check app.js。生成時の静的確認のみ。公式資料のAPI照合、依存ライセンス・配信版の最終確認、Node構文、実ライブラリ、CDN実ロード、Pages、スマホ、WordPressは最終審査で確認する。

## 出典
- https://github.com/cozmo/jsQR
依存URL：https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js
