# 大量の点の表示半径を変える｜deck.gl

架空の平面上に400点を配置し、点の大きさを変更して見え方を比較する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/deckgl-point-radius/ （Pages・ブラウザー動作未確認）
- [HTML](../../docs/demos/deckgl-point-radius/index.html)
- [JavaScript](../../docs/demos/deckgl-point-radius/app.js)

## 実行環境
現代的なブラウザー。依存版 8.9.36 の外部CDN通信が必要。HTMLとapp.jsを同じフォルダーに置き、必要なら python3 -m http.server 8000 --bind 127.0.0.1 を実行して http://127.0.0.1:8000/ を開く。終了はCtrl+C。個人情報や権限は不要。

## 操作
半径1、3、8を比べる。点が重なって見えることと点の個数の違いを確認する。

## 期待結果
400点の位置は不変。半径が大きいと点が重なりやすくなる。

## 仕組み
OrthographicViewとScatterplotLayerを使用し、radiusUnitsをpixelsにしてgetRadiusを更新する。

点の位置と描画半径は異なる属性である。位置を変えずに半径だけを変更すると、密集部分で点が重なる。点の面積が増えても観測件数は増えない。この教材では地図タイルも地理座標も使わず、20×20の格子上に架空の点を置く。WebGLの利用可否は端末に依存し、描画性能を評価したものではない。

## 応用
データ可視化の点密度や表示設計を学ぶ。実位置・個人データは扱わない。

## 検証・切り分け
CDNとConsole、ファイル配置を確認する。通信制限を回避しない。期待結果は設計上の値で実測ではない。構文検査は node --check app.js。生成時の静的確認のみ。公式資料のAPI照合、依存ライセンス・配信版の最終確認、Node構文、実ライブラリ、CDN実ロード、Pages、スマホ、WordPressは最終審査で確認する。

## 出典
- https://deck.gl/docs/api-reference/core/orthographic-view
- https://deck.gl/docs/api-reference/layers/scatterplot-layer
依存URL：https://cdn.jsdelivr.net/npm/deck.gl@8.9.36/dist.min.js
