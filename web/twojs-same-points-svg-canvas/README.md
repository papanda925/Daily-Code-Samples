# 同じ点、違う描き方

[ライブデモ](https://papanda925.github.io/Daily-Code-Samples/demos/twojs-same-points-svg-canvas/)

1. A→B→A：両方4→5→4点。
2. 3番を強調：位置・点数はそのまま半径7→11。
3. Bへ切り替え：3番の強調を維持。
4. リセット：A、強調なし。

教材は docs/demos/twojs-same-points-svg-canvas にあります。index.html と vendor/ を同じ構成で配置。ライブラリとライセンスは変更していません。

テスト：node web/twojs-same-points-svg-canvas/test.cjs docs/demos/twojs-same-points-svg-canvas/index.html docs/demos/twojs-same-points-svg-canvas/vendor/two.min.js

66項目合格（実Two.Circle、模擬描画面・DOM）。実ブラウザー描画・実機・Pages未確認。
