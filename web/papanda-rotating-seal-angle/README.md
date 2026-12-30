# 回転印章｜JavaScriptで剰余と角度差を試す

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-rotating-seal-angle/)

一周する角度を余りで表し、359度と0度のような境目でも短い角度差を求める。

## 遊び方

1. スタートで印が回転、止める（1）で一回だけ判定。
2. 目標90度、短い角度差が15度以下なら成功。75°・105°も含みます。
3. 実際に止めた値は結果に固定。もう一度で0度から再挑戦。

## 教材の焦点

現在角度と最短角度差、境界75/105度および359/0度の例を表示。終了時の角度固定。

[HTML本体](../../docs/demos/papanda-rotating-seal-angle/index.html)。HTML単体で動作。外部通信・永続保存なし。

## 検査

`node web/papanda-rotating-seal-angle/test.cjs` — 21項目合格（実JavaScript、模擬DOM、題材に応じた時計や保存領域）。実ブラウザー・スマホ・Pages公開表示は未確認。
