# 手書きの線をPNG画像に変える｜Signature Pad

架空の線や記号を描き、Canvasの描画結果をPNG画像へ変換する。署名や個人情報は入力しない。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/signature-pad-line-lab/ （Pages反映・実ブラウザー未確認）
- [HTML](../../docs/demos/signature-pad-line-lab/index.html)
- [JavaScript](../../docs/demos/signature-pad-line-lab/app.js)

## 実行環境
現代的なブラウザー。Signature Pad 5.1.4 を外部CDNから読み込む。ライブラリの実ロードは未確認。ログイン・位置情報・カメラは不要。架空データだけを使用する。ローカル試験ではHTMLとapp.jsを同じ場所に保存し、必要に応じてローカルHTTPサーバーで開く。

## 操作
適当な丸や線を描き、PNGへ変換を押す。画像を確認し、消すを押す。空の状態でも変換を試す。

## 期待結果
描いた線が画像に現れる。消すとキャンバスとプレビューが空になる。空の変換は案内を表示する。

## 仕組み
SignaturePadでポインター入力を扱い、isEmptyで空判定、toDataURLでPNGを生成、clearで初期化する。

## 応用
手書きメモの画像化の基礎。本人確認や電子署名の法的要件を満たす仕組みではない。機密情報は描かない。

## 切り分け
結果が表示されなければ開発者ツールのNetworkでCDN取得を確認し、Consoleのエラーを読む。組織の通信制限を回避しない。HTMLとapp.jsの配置も確認する。

## 検証・出典
公式資料：https://github.com/szimek/signature_pad
依存URL：https://cdn.jsdelivr.net/npm/signature_pad@5.1.4/dist/signature_pad.umd.min.js
生成時にHTMLの入力ID・コード・説明を静的に照合。実行可能な検査：node --check app.js。Node検査およびブラウザー実行、CDN応答、モバイル、WordPressは未確認。外部通信先に通常の接続情報は伝わるが、教材コードは入力をアップロードしない。依存ライセンスの適用条件は未確認です。利用・再配布前に確認してください。
