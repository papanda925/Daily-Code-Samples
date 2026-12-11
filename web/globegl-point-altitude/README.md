# 地球儀上のデータを高さで表す｜Globe.gl

架空の3地点の値を地球儀の突起で表示し、高さの倍率を変更する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/globegl-point-altitude/ （Pages・ブラウザー動作未確認）
- [HTML](../../docs/demos/globegl-point-altitude/index.html)
- [JavaScript](../../docs/demos/globegl-point-altitude/app.js)

## 実行環境
現代的なブラウザー。依存版 2.46.2 の外部CDN通信が必要。HTMLとapp.jsを同じフォルダーに置き、必要なら python3 -m http.server 8000 --bind 127.0.0.1 を実行して http://127.0.0.1:8000/ を開く。終了はCtrl+C。個人情報や権限は不要。

## 操作
地球儀をドラッグして回転し、高さ倍率を1、2、0へ変える。

## 期待結果
地点は移動せず、突起の高さだけが変わる。倍率0では突起の高さが0になる。

## 仕組み
pointsDataで緯度経度と値を持つ配列を渡し、pointAltitudeで地球半径に対する高さを指定する。

地球儀の位置を示す緯度経度と、可視化する値は異なる属性である。高さは物理的な標高ではなく、表示用の倍率である。地球画像や外部地図タイルは使わず、単色の球面上に架空の地点を描く。3Dの視点によって裏側の点が隠れるため、回転して確認する必要がある。数値一覧も表示し、高さのみで値を判断しない。

## 応用
地理データの3D可視化の入口。実測値や標高を表すものではない。

## 検証・切り分け
CDNとConsole、ファイル配置を確認する。通信制限を回避しない。期待結果は設計上の値で実測ではない。構文検査は node --check app.js。生成時の静的確認のみ。公式資料のAPI照合、依存ライセンス・配信版の最終確認、Node構文、実ライブラリ、CDN実ロード、Pages、スマホ、WordPressは最終審査で確認する。

## 出典
- https://github.com/vasturiano/globe.gl
依存URL：https://cdn.jsdelivr.net/npm/globe.gl@2.46.2/dist/globe.gl.min.js

初期化はv2.46.2公式文書の `new Globe(element)` を使用。倍率1／2／0の入力と出力文字はNodeの代替描画で確認。CDN実ロード、WebGL、Pagesは未確認。公開ページは旧版のまま。
