# 同じ長さの文字列の圧縮率を比べる｜fflate

同じ4096文字でも内容の繰り返しによってGZIP圧縮後のサイズが異なることを学ぶ。既存JSZipのフォルダー配布教材とは異なる。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/fflate-gzip-pattern/ （Pages反映・実ブラウザー未確認）
- [HTML](../../docs/demos/fflate-gzip-pattern/index.html)
- [JavaScript](../../docs/demos/fflate-gzip-pattern/app.js)

## 実行環境
現代的なブラウザー。fflate 0.8.2 を外部CDNから読み込む。ライブラリの実ロードは未確認。ログイン・位置情報・カメラは不要。架空データだけを使用する。ローカル試験ではHTMLとapp.jsを同じ場所に保存し、必要に応じてローカルHTTPサーバーで開く。

## 操作
繰り返しを選び実行する。疑似乱数へ変更し、圧縮後バイト数と復元一致を比べる。

## 期待結果
繰り返しデータのほうが小さくなると期待できる。どちらも復元結果が元と一致することが必要。

## 仕組み
strToU8で文字列をUTF-8バイト列へ変換し、gzipSyncで圧縮、gunzipSyncとstrFromU8で復元する。比率は圧縮後÷元のバイト数。

## 応用
ログ転送量を概算する考え方の入口。実データ、圧縮レベル、ヘッダー、処理時間により結果は変わる。

## 切り分け
結果が表示されなければ開発者ツールのNetworkでCDN取得を確認し、Consoleのエラーを読む。組織の通信制限を回避しない。HTMLとapp.jsの配置も確認する。

## 検証・出典
公式資料：https://github.com/101arrowz/fflate
依存URL：https://cdn.jsdelivr.net/npm/fflate@0.8.2/umd/index.js
生成時にHTMLの入力ID・コード・説明を静的に照合。実行可能な検査：node --check app.js。Node検査およびブラウザー実行、CDN応答、モバイル、WordPressは未確認。外部通信先に通常の接続情報は伝わるが、教材コードは入力をアップロードしない。依存ライセンスの適用条件は未確認です。利用・再配布前に確認してください。
