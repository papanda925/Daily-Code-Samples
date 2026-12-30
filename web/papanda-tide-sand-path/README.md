# 満ち潮の砂浜｜JavaScriptで時間制限と移動できるマスを試す

## ライブデモ

[その場で試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-tide-sand-path/)

マスごとに異なる水没時刻を持ち、今いる足元と次の道を別々に確認する。

## 遊び方・操作

1. スタートで0番。前進（1）で灯台5を目指す。
2. 各砂のマスには水没時刻があり、時刻に達する前しか通れない。
3. 足元または次の道が水没すると失敗、5到着で成功。別タブで休止、再挑戦。

足元・次のマスの水没時刻と通行可否を別表示、水没時の足元・灯台にも文字を表示。

[HTML本体](../../docs/demos/papanda-tide-sand-path/index.html)。

## 検査

`node web/papanda-tide-sand-path/test.cjs` — 23項目合格（実JavaScript、模擬DOM・必要に応じ模擬時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
