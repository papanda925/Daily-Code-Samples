# 図面の拡大率と移動を操作する｜Panzoom

元のSVGを変更せず、CSS変換で図面の見える範囲を変える。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/panzoom-diagram-scale/ （Pages反映・実ブラウザー未確認）
- [HTML](../../docs/demos/panzoom-diagram-scale/index.html)
- [JavaScript](../../docs/demos/panzoom-diagram-scale/app.js)

## 実行環境
現代的なブラウザー。Panzoom 4.6.2 を外部CDNから読み込む。ライブラリの実ロードは未確認。ログイン・位置情報・カメラは不要。架空データだけを使用する。ローカル試験ではHTMLとapp.jsを同じ場所に保存し、必要に応じてローカルHTTPサーバーで開く。

## 操作
拡大を2回押す。図をドラッグし、縮小、戻すを試す。

## 期待結果
拡大率は1〜4の範囲。戻すと倍率1と初期位置になる。

## 仕組み
PanzoomでSVGを操作可能にし、zoomIn、zoomOut、resetを呼ぶ。getScaleで現在の倍率を読む。

## 応用
設備配置図など細部を確認する画面の基礎になる。画面拡大は元データの解像度や正確さを増やす処理ではない。

## 切り分け
結果が表示されなければ開発者ツールのNetworkでCDN取得を確認し、Consoleのエラーを読む。組織の通信制限を回避しない。HTMLとapp.jsの配置も確認する。

## 検証・出典
公式資料：https://github.com/timmywil/panzoom
依存URL：https://cdn.jsdelivr.net/npm/@panzoom/panzoom@4.6.2/dist/panzoom.min.js
生成時にHTMLの入力ID・コード・説明を静的に照合。実行可能な検査：node --check app.js。Node検査およびブラウザー実行、CDN応答、モバイル、WordPressは未確認。外部通信先に通常の接続情報は伝わるが、教材コードは入力をアップロードしない。依存ライセンスの適用条件は未確認です。利用・再配布前に確認してください。
