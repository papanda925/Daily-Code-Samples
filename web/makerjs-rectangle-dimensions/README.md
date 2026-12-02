# 寸法を変えて設計図を生成する｜Maker.js

高さ40の長方形の幅を変更し、設計図と外接矩形の寸法を比較する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/makerjs-rectangle-dimensions/ （Pages・ブラウザー動作未確認）
- [HTML](../../docs/demos/makerjs-rectangle-dimensions/index.html)
- [JavaScript](../../docs/demos/makerjs-rectangle-dimensions/app.js)

## 実行環境
現代的なブラウザー。依存版 0.18.1 の外部CDN通信が必要。HTMLとapp.jsを同じフォルダーに置き、必要なら python3 -m http.server 8000 --bind 127.0.0.1 を実行して http://127.0.0.1:8000/ を開く。終了はCtrl+C。個人情報や権限は不要。

## 操作
幅20、60、100を選ぶ。生成したSVGと寸法表示を確認する。

## 期待結果
高さ40は一定で幅だけが変わる。外接寸法は設定値と一致する。

## 仕組み
models.Rectangleで図形を生成し、measure.modelExtentsで寸法を計算、exporter.toSVGで出力する。

CADのモデルと画面に描くSVGは別の表現である。モデルの幅は座標系における長さであり、ブラウザーの画素数ではない。出力図の表示倍率は描画領域によって変わる場合がある。外接矩形のhighとlowの差を調べることでモデル上の寸法を確認できる。今回は形状を固定の関数と数値入力だけで生成し、外部SVGや任意のコードを読み込まない。

## 応用
寸法入力から図面を作る考え方を学ぶ。加工用データではなく、実寸精度や公差は未検証。

## 検証・切り分け
CDNとConsole、ファイル配置を確認する。通信制限を回避しない。期待結果は設計上の値で実測ではない。構文検査は app.jsをapp.mjsへコピーして node --check app.mjs。生成時の静的確認のみ。公式資料のAPI照合、依存ライセンス・配信版の最終確認、Node構文、実ライブラリ、CDN実ロード、Pages、スマホ、WordPressは最終審査で確認する。

## 出典
- https://maker.js.org/docs/basic-drawing/
- https://maker.js.org/docs/api/classes/makerjs.models.rectangle.html
依存URL：https://cdn.jsdelivr.net/npm/makerjs@0.18.1/+esm
