# 高解像度画像の細部を拡大する｜OpenSeadragon

自作の高解像度格子画像を拡大し、全体表示では読めない小さな番号を見つける。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/openseadragon-detail-zoom/ （Pages到達・実ブラウザー未確認）
- [HTML](../../docs/demos/openseadragon-detail-zoom/index.html)
- [JavaScript](../../docs/demos/openseadragon-detail-zoom/app.js)

## 実行環境
現代的なブラウザー。OpenSeadragon 4.1.1 を外部CDNから取得する。ライブラリ実ロードは未確認。ログインや位置情報・カメラ・マイクは不要。ローカルで試す場合はHTMLとapp.jsを同じフォルダーに保存する。必要ならその場所で python3 -m http.server 8000 --bind 127.0.0.1 を起動し http://127.0.0.1:8000/ を開く。終了はCtrl+C。

## 操作
全体を見てから拡大を数回押す。画像をドラッグして別の番号を探し、全体に戻すを押す。

## 期待結果
拡大時は小さな格子番号を確認しやすくなる。全体に戻すと初期表示範囲へ復帰する。

## 仕組み
Canvasで1600×1200の架空画像を生成し、ImageTileSourceで読み込む。viewport.zoomByとgoHomeで表示倍率を操作する。

大きな画像を画面幅に合わせると、画像内の小さな文字は縮小される。表示倍率を上げることで元画像の細部を見やすくできる。これは元画像に存在しない情報を補完する処理ではない。OpenSeadragonのviewport倍率は画像ピクセルの等倍と同じ意味ではないため、表示値をそのまま実解像度と解釈しない。この教材は単一画像を使っており、巨大な画像をタイル分割して取得するDeep Zoom Imageの通信最適化までは扱わない。既存のPanzoom教材とは異なり、高解像度ラスター画像ビューアーとviewport座標を扱う。

## 応用
地図、設計図、画像資料の閲覧UIの基礎。外部画像や実資料を使用せず、生成画像のみを扱う。

## 切り分け
開発者ツールのNetworkでCDN取得を、Consoleで実行エラーを確認する。HTMLとapp.jsの配置を確認する。組織の通信制限を回避しない。条件を初期値に戻して再度操作する。

## 検証・出典
- https://openseadragon.github.io/examples/tilesource-image/
- https://openseadragon.github.io/docs/OpenSeadragon.Viewport.html
依存URL：https://cdn.jsdelivr.net/npm/openseadragon@4.1.1/build/openseadragon/openseadragon.min.js
実行可能な構文検査：node --check app.js。生成時の構成確認のみ。Node構文、実ライブラリ、CDN応答、実ブラウザー、モバイル、Pages、WordPress、依存ライセンスの最終確認は未実施。CDNに通常の通信情報は伝わるが、教材コードは入力を外部送信しない。正式納品前に検査する。
