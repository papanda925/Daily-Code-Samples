# SVG：館内ルートの距離から現在地を求める

## ライブデモ

[GitHub Pagesで試す](https://papanda925.github.io/Daily-Code-Samples/demos/svg-path-length-floor-guide/)

[教材HTML](../../docs/demos/svg-path-length-floor-guide/index.html) を開き、つまみを動かします。0%は入口、100%は展示室。50%は参照計算で距離170／全長340 SVG単位、座標(148,72)。実際の距離はブラウザーのSVG APIで取得します。架空の図だけを使い、通信、外部依存、位置情報は使いません。

Node.js v24.24.0の参照計算・ロジック9件と模擬DOM4件を確認。ネイティブのSVG APIと描画、公開URLへの直接到達は未確認です。

