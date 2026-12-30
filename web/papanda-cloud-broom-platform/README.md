# ほうきで雲掃除｜JavaScript：オーバーレイ状態と下の足場

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-cloud-broom-platform/)

雲を取り除く状態と、その下に元からある地面の情報を分けよう。

## 遊び方

1. スタートで5つの列が雲に覆われています。列番号（1〜5）を押すと雲だけが取れます。
2. 足場が3つ見つかったら成功。空の列を開けても足場の数は増えません。
3. 同じ列を二度押しても、発見数が増えないことを確認。もう一度で全部の列を雲で覆います。

## 教材の焦点

地面配列から発見・成功条件を導出。確認済み列と足場数を分離し、同じ列の二重操作を明示。

[HTML本体](../../docs/demos/papanda-cloud-broom-platform/index.html)。HTML単体で動作、外部通信・保存なし。

## 検査

`node web/papanda-cloud-broom-platform/test.cjs` — 30項目合格（実JavaScript、模擬DOM・時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
