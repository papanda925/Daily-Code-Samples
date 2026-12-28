# 図形を動かして座標を確認する｜Konva

図形をドラッグするとCanvas内部の座標が更新される様子を学ぶ。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/konva-drag-position/ （Pages反映・実ブラウザー未確認）
- [HTML](../../docs/demos/konva-drag-position/index.html)
- [JavaScript](../../docs/demos/konva-drag-position/app.js)

## 実行環境
現代的なブラウザー。Konva 10.3.0 を外部CDNから読み込む。ライブラリの実ロードは未確認。ログイン・位置情報・カメラは不要。架空データだけを使用する。ローカル試験ではHTMLとapp.jsを同じ場所に保存し、必要に応じてローカルHTTPサーバーで開く。

## 操作
青い四角を右へ移動し、次に下へ移動する。「初期位置へ」で戻す。

## 期待結果
右へ移動するとxが増え、下へ移動するとyが増える。リセットでx=20、y=20に戻る。

## 仕組み
Stageは画面、Layerは描画層、Rectは図形。draggableを有効にしdragmoveイベントで位置を取得する。

## 応用
配置エディターや簡易レイアウトの基礎になる。実用化には重なりや範囲、保存やキーボード操作の設計が必要だ。

## 切り分け
結果が表示されなければ開発者ツールのNetworkでCDN取得を確認し、Consoleのエラーを読む。組織の通信制限を回避しない。HTMLとapp.jsの配置も確認する。

## 検証・出典
公式資料：https://konvajs.org/docs/drag_and_drop/Drag_and_Drop.html
依存URL：https://cdn.jsdelivr.net/npm/konva@10.3.0/konva.min.js
生成時にHTMLの入力ID・コード・説明を静的に照合。実行可能な検査：node --check app.js。Node検査およびブラウザー実行、CDN応答、モバイル、WordPressは未確認。外部通信先に通常の接続情報は伝わるが、教材コードは入力をアップロードしない。依存ライセンスの適用条件は未確認です。利用・再配布前に確認してください。
