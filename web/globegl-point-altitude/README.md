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
v2.46.2の公式資料に合わせ、`new Globe(element)` を使用。固定版のJavaScriptを代替のDOMと描画クラスで実行し、高さ倍率1→2→0→1の表示値、地点の座標が変わらないこと、初期化失敗時の案内を確認した。実ブラウザー、CDN実ロード、WebGL描画、公開Pagesへの反映は未確認。

表示されないときは、HTMLとapp.jsの配置、CDNの取得、Consoleのエラーを確認する。通信制限は回避しない。外部CDNに通常の接続情報は伝わるが、架空の地点データはコードから外部に送信しない。

## 出典
- [Globe.GL v2.46.2公式資料](https://github.com/vasturiano/globe.gl/blob/v2.46.2/README.md)
- [Globe.GL v2.46.2ライセンス](https://github.com/vasturiano/globe.gl/blob/v2.46.2/LICENSE)
- [依存する配布ファイル](https://cdn.jsdelivr.net/npm/globe.gl@2.46.2/dist/globe.gl.min.js)
