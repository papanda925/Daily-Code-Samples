# 標準偏差で正規分布の形を変える｜jStat

平均を0に固定し、標準偏差による確率密度の形の違いを可視化する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/jstat-normal-spread/ （Pages反映・実ブラウザー未確認）
- [HTML](../../docs/demos/jstat-normal-spread/index.html)
- [JavaScript](../../docs/demos/jstat-normal-spread/app.js)

## 実行環境
現代的なブラウザー。jStat 1.9.6 を外部CDNから読み込む。ライブラリの実ロードは未確認。ログイン・位置情報・カメラは不要。架空データだけを使用する。ローカル試験ではHTMLとapp.jsを同じ場所に保存し、必要に応じてローカルHTTPサーバーで開く。

## 操作
標準偏差を0.5、1、2に変更する。中心の高さと左右の広がりを比較する。

## 期待結果
0.5では山が狭く高い。2では広く低い。平均0、描画軸-4〜4を固定する。

## 仕組み
jStat.normal.pdf(x,0,sigma)で確率密度を計算し、各点をSVGのパスへ変換する。縦軸は密度であり一点の確率ではない。

## 応用
測定値のばらつきを理解する入口。実際のデータが正規分布に従うかは別途確認する。

## 切り分け
結果が表示されなければ開発者ツールのNetworkでCDN取得を確認し、Consoleのエラーを読む。組織の通信制限を回避しない。HTMLとapp.jsの配置も確認する。

## 検証・出典
公式資料：https://jstat.github.io/all.html
依存URL：https://cdnjs.cloudflare.com/ajax/libs/jstat/1.9.6/jstat.min.js
生成時にHTMLの入力ID・コード・説明を静的に照合。実行可能な検査：node --check app.js。Node検査およびブラウザー実行、CDN応答、モバイル、WordPressは未確認。外部通信先に通常の接続情報は伝わるが、教材コードは入力をアップロードしない。依存ライセンスの適用条件は未確認です。利用・再配布前に確認してください。
