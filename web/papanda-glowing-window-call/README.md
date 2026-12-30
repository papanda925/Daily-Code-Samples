# 光る窓番｜JavaScriptで先頭の番号と選択の厳密等価を試す

## ライブデモ

[その場で試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-glowing-window-call/)

先頭の番号と選択を比較し、一件ずつ期限内に処理する。

## 遊び方・操作

1. 光った番号の窓を押す。
2. 1件につき2000ms未満。誤選択と期限切れでも次へ。
3. 5件の履歴と得点を確認、もう一度。

呼出番号・選択・期限切れ・得点の履歴を分けて表示。

[HTML本体](../../docs/demos/papanda-glowing-window-call/index.html)。

## 検査

`node web/papanda-glowing-window-call/test.cjs` — 27項目合格（実JavaScript、模擬DOM・必要に応じ模擬時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
