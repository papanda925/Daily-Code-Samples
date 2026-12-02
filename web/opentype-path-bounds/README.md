# 文字のような輪郭と外接矩形を比べる｜OpenType.js

自作の曲線輪郭をOpenType.jsのPathで構成し、外接矩形が制御点に応じて変わることを確認する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/opentype-path-bounds/ （Pages・ブラウザー動作未確認）
- [HTML](../../docs/demos/opentype-path-bounds/index.html)
- [JavaScript](../../docs/demos/opentype-path-bounds/app.js)

## 実行環境
現代的なブラウザー。依存版 1.3.4 の外部CDN通信が必要。HTMLとapp.jsを同じフォルダーに置き、必要なら python3 -m http.server 8000 --bind 127.0.0.1 を実行して http://127.0.0.1:8000/ を開く。終了はCtrl+C。個人情報や権限は不要。

## 操作
高さ10、50、100へ変更し、橙色の外接矩形と輪郭を比較する。

## 期待結果
曲線のふくらみが変わり、外接矩形の上端や高さが更新される。

## 仕組み
opentype.Pathで曲線を構成し、toPathDataでSVGへ描画、getBoundingBoxで外接矩形を求める。

フォントの輪郭は曲線と直線の組み合わせで記述できる。外接矩形は実際の曲線が占める範囲を表す。制御点そのものが曲線上に存在するとは限らないため、全制御点の最大値を取る方法とは異なる。文字の送り幅は次の文字を配置するための量であり、輪郭の外接矩形とは別である。今回はフォントファイルを読み込まず、自作の輪郭だけを用いる。

## 応用
フォント描画や文字の配置の仕組みの学習。フォントの再配布やライセンス問題を避けるため外部フォントは使わない。

## 検証・切り分け
CDNとConsole、ファイル配置を確認する。通信制限を回避しない。期待結果は設計上の値で実測ではない。構文検査は node --check app.js。生成時の静的確認のみ。公式資料のAPI照合、依存ライセンス・配信版の最終確認、Node構文、実ライブラリ、CDN実ロード、Pages、スマホ、WordPressは最終審査で確認する。

## 出典
- https://github.com/opentypejs/opentype.js
依存URL：https://cdn.jsdelivr.net/npm/opentype.js@1.3.4/dist/opentype.min.js
