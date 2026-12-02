# 地理データを変えずに線の色と幅を変える｜MapLibre GL JS

架空のGeoJSON線を単色背景へ描き、データの座標を変えずに描画スタイルだけを変える。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/maplibre-geojson-style/ （Pages・ブラウザー動作未確認）
- [HTML](../../docs/demos/maplibre-geojson-style/index.html)
- [JavaScript](../../docs/demos/maplibre-geojson-style/app.js)

## 実行環境
現代的なブラウザー。依存版 4.7.1 の外部CDN通信が必要。HTMLとapp.jsを同じフォルダーに置き、必要なら python3 -m http.server 8000 --bind 127.0.0.1 を実行して http://127.0.0.1:8000/ を開く。終了はCtrl+C。個人情報や権限は不要。

## 操作
線幅を1、12にし、色を切り替える。線の端点の位置が変わらないことを確認する。

## 期待結果
線幅・色のみ変化する。座標列は3点のまま。

## 仕組み
空のstyleとGeoJSON sourceを使い、lineレイヤーのpaint属性をsetPaintPropertyで更新する。

地理データの座標とレイヤーの表示方法を分離して管理する。線幅を変えても実際の地理的な距離が変わるわけではない。GeoJSONは経度・緯度の順で座標を指定する。背景は単色であり、外部地図タイルや地名データは取得しない。WebGLが使えない端末では描画できない可能性がある。

## 応用
地理情報システムのスタイル設計の学習。道路や実際の移動経路を表すものではない。

## 検証・切り分け
CDNとConsole、ファイル配置を確認する。通信制限を回避しない。期待結果は設計上の値で実測ではない。構文検査は node --check app.js。生成時の静的確認のみ。公式資料のAPI照合、依存ライセンス・配信版の最終確認、Node構文、実ライブラリ、CDN実ロード、Pages、スマホ、WordPressは最終審査で確認する。

## 出典
- https://maplibre.org/maplibre-gl-js/docs/examples/add-a-geojson-line/
依存URL：https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.js
