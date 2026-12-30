# 流れるラベル｜注文との一致と受付期限をJavaScriptで判定する

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-flowing-label/)

注文と印の一致、選択したか、受付期限という三つの条件を分けて得点にする。

## 遊び方

1. 星だけ選ぶ。丸と三角は見送る。
2. 各箱の受付は3秒、1箱につき判定は一回。
3. 履歴の選択/見送り/○×を読み、5箱の得点を比べる。

## 教材の焦点

箱ごとの印・選択/見送り・判定結果を履歴表示、受付中と受付終了の状態を文字化、再挑戦で履歴消去。

[HTML本体](../../docs/demos/papanda-flowing-label/index.html)。HTML単体で動作。外部通信・永続保存なし。

## 検査

`node web/papanda-flowing-label/test.cjs` — 15項目合格（実JavaScript、模擬DOM、題材に応じた時計や保存領域）。実ブラウザー・スマホ・Pages公開表示は未確認。
