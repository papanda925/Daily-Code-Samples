# 小さなGeoTIFFの画素値を読み取る｜GeoTIFF.js

3×3の人工的な数値ラスタをTIFF形式に変換し、指定行・列の値を読み出す。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/geotiff-raster-values/ （Pages・ブラウザー動作未確認）
- [HTML](../../docs/demos/geotiff-raster-values/index.html)
- [JavaScript](../../docs/demos/geotiff-raster-values/app.js)

## 実行環境
現代的なブラウザー。依存版 2.1.3 の外部CDN通信が必要。HTMLとapp.jsを同じフォルダーに置き、必要なら python3 -m http.server 8000 --bind 127.0.0.1 を実行して http://127.0.0.1:8000/ を開く。終了はCtrl+C。個人情報や権限は不要。

## 操作
生成して読み取るを押し、行0列0、行2列2を選んで比較する。

## 期待結果
値は10〜90。行0列0は10、行2列2は90。緯度や実標高は表さない。

## 仕組み
writeArrayBufferで小さなラスタを生成し、fromArrayBufferで読み直してreadRastersで画素値を得る。

ラスタは行と列で並べた数値の集合である。画像として色を表示することと元の数値を取得することは異なる。GeoTIFFには座標参照情報などを含められるが、今回の人工データは地理座標を設定しない単純なTIFFラスタである。実際の地理データを扱うときは座標系、画素の大きさ、欠損値、バンド、単位を確認する。行・列の添字は0から始まる。

## 応用
ラスタデータの構造を学ぶ。実測標高や災害評価には使用しない。

## 検証・切り分け
CDNとConsole、ファイル配置を確認する。通信制限を回避しない。期待結果は設計上の値で実測ではない。構文検査は app.jsをapp.mjsへコピーして node --check app.mjs。生成時の静的確認のみ。公式資料のAPI照合、依存ライセンス・配信版の最終確認、Node構文、実ライブラリ、CDN実ロード、Pages、スマホ、WordPressは最終審査で確認する。

## 出典
- https://geotiffjs.github.io/geotiff.js/
依存URL：https://cdn.jsdelivr.net/npm/geotiff@2.1.3/+esm
