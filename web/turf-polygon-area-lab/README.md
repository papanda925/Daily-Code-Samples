# 緯度経度の四角形の面積を比べる｜Turf.js

同じ緯度経度差で作る架空の四角形について、緯度が変わると面積がどう変わるかを比べる。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/turf-polygon-area-lab/ （Pages到達・実ブラウザー未確認）
- [HTML](../../docs/demos/turf-polygon-area-lab/index.html)
- [JavaScript](../../docs/demos/turf-polygon-area-lab/app.js)

## 実行環境
現代的なブラウザー。Turf.js 7.0.0 を外部CDNから取得する。ライブラリ実ロードは未確認。ログインや位置情報・カメラ・マイクは不要。ローカルで試す場合はHTMLとapp.jsを同じフォルダーに保存する。必要ならその場所で python3 -m http.server 8000 --bind 127.0.0.1 を起動し http://127.0.0.1:8000/ を開く。終了はCtrl+C。

## 操作
緯度0、30、60度を選び、面積の表示を比較する。模式図は位置関係だけを示す。

## 期待結果
経度幅と緯度幅を同じ1度に固定しても、高緯度側の面積は小さくなる。実測面積ではない。

## 仕組み
GeoJSON形式の閉じたリングをturf.polygonで作成し、turf.areaで平方メートルを取得、平方キロメートルに換算する。

緯度経度の単位は角度であり、平面上のメートル座標とは異なる。同じ経度差でも、赤道付近と高緯度では地表上の長さが異なる。GeoJSONでは座標順が経度、緯度である。四角形の最後に最初の点を追加して閉じたリングを構成する。面積の戻り値は平方メートルなので、100万で割れば平方キロメートルとなる。モデルに基づく計算結果を地籍や測量の精密値として利用しない。図は緯度の模式的な移動を示すだけで、面積の縮尺を表現しない。

## 応用
GISの面積計算の学習。正確な測量・境界確認・災害判断には専門データと検証が必要。

## 切り分け
開発者ツールのNetworkでCDN取得を、Consoleで実行エラーを確認する。HTMLとapp.jsの配置を確認する。組織の通信制限を回避しない。条件を初期値に戻して再度操作する。

## 検証・出典
- https://turfjs.org/docs/7.0.0/api/area
- https://turfjs.org/docs/api/polygon
依存URL：https://cdn.jsdelivr.net/npm/@turf/turf@7.0.0/turf.min.js
実行可能な構文検査：node --check app.js。生成時の構成確認のみ。Node構文、実ライブラリ、CDN応答、実ブラウザー、モバイル、Pages、WordPress、依存ライセンスの最終確認は未実施。CDNに通常の通信情報は伝わるが、教材コードは入力を外部送信しない。正式納品前に検査する。
