# Rough.jsで手描き風図形を比較する
通常SVGとRough.jsの四角・円を上下に並べ、roughnessだけを変更する。
## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/roughjs-sketch-compare/ （Pages到達・ブラウザ動作未確認）
- [HTML](../../docs/demos/roughjs-sketch-compare/index.html)
- [JavaScript](../../docs/demos/roughjs-sketch-compare/app.js)
## 実行環境と手順
現代的なSVG対応ブラウザー、Rough.js 4.6.6を取得するインターネット接続が必要。HTMLとapp.jsを同じフォルダーに保存してHTMLを開く。
1. 初期値1を確認する。
2. スライダーを0、3に変えて輪郭を比較する。
3. 初期値に戻すを押し、1に戻ることを確認する。
## 期待結果
0では四角の線が整い、3では手描き風の揺らぎが大きくなる。標準SVGは変化しない。seed=42を固定するため、同じ入力値に戻すと同じ条件で描画する。
## 仕組みと変更実験
rough.svg(svg)で描画器を作り、rectangleとcircleが返すSVG要素で既存の子要素を置換する。roughnessは揺らぎ、seedは疑似乱数の初期値。fillStyleをsolidからhachureに変えれば塗り方も比較できる。
## うまくいかないとき
標準SVGだけ表示される場合はCDN取得をNetworkで確認する。ファイルが同じフォルダーにあるか、Consoleにエラーがないか確認する。組織の通信制限を回避しない。
## 安全・検証・出典
架空の図形のみ、入力送信・保存・権限要求なし。CDNには通常の接続情報が伝わる。Rough.jsはMIT。公式APIと版を確認。JavaScriptの描画関数を模擬APIで実行しroughness=0,3とseed固定を確認。実SVG描画、CDN取得、Pages、スマホ実機、WordPress未確認。
- https://github.com/rough-stuff/rough
- https://github.com/rough-stuff/rough/wiki
## ブログとの対応
記事では操作と仕組みを説明し、ここに全コードを置く。記事の公開URLは未確定。
