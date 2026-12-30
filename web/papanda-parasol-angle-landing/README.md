# パラソルふわり｜JavaScriptで角度を横方向の移動量にする三角関数を試す

## ライブデモ

[その場で試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-parasol-angle-landing/)

角度をsinで横方向の移動量に変換し、着地位置を予測する。

## 遊び方・操作

1. 高度6から1手で1下がる。左（1）=-30°、中央（2）=0°、右（3）=30°。
2. 横移動はsinに風+0.25を足す。目標2から距離0.75以下で着地成功。
3. 6手で終了、候補の横移動と位置を確認。もう一度で再挑戦。

角度・横移動量（風込み）・次の位置を実計算で予測、着地条件と途中の位置を分離。

[HTML本体](../../docs/demos/papanda-parasol-angle-landing/index.html)。

## 検査

`node web/papanda-parasol-angle-landing/test.cjs` — 23項目合格（実JavaScript、模擬DOM・必要に応じ模擬時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
