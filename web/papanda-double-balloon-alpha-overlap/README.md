# ダブル気球の輪郭｜JavaScript：半透明の重なりと合成アルファ

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-double-balloon-alpha-overlap/)

二つの半透明な形が重なるとき、不透明度がどう合成されるか計算で理解しよう。

## 遊び方

1. A・Bの不透明度を0.25、0.50、0.75から増減（1〜4）します。
2. 重なりはA+B×(1−A)。単純に加えた数字と違います。比較（5）で目標0.75か確認。
3. A・Bを0.50ずつに合わせると成功。もう一度で両方0.25に戻ります。

## 教材の焦点

透明度と不透明度の混同を解消し、単純加算・合成計算・見本との差を表示。

[HTML本体](../../docs/demos/papanda-double-balloon-alpha-overlap/index.html)。HTML単体で動作、外部通信・保存なし。

## 検査

`node web/papanda-double-balloon-alpha-overlap/test.cjs` — 27項目合格（実JavaScript、模擬DOM・時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
