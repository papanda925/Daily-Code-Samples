# 氷のひび｜JavaScriptで経過時間と消える足場の判定を試す

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ice-cracks-timed-step/)

消える足場の期限を時間で管理し、次の足場では時計をリセットする。

## 遊び方

1. スタートで最初の氷。次へ（1）を押すと一枚進みます。
2. 各氷に乗ってから1600ms未満で次へ。1600ms以上は失敗。
3. 4枚渡れば成功。別タブで休止、次の氷で期限をリセット。もう一度で最初から。

## 教材の焦点

今乗った時点からの経過・残り・条件を表示、クリア後に新しい期限が表示される紛らわしさを解消。

[HTML本体](../../docs/demos/papanda-ice-cracks-timed-step/index.html)。HTML単体で動作。外部通信・永続保存なし。

## 検査

`node web/papanda-ice-cracks-timed-step/test.cjs` — 22項目合格（実JavaScript、模擬DOM、題材に応じた時計や保存領域）。実ブラウザー・スマホ・Pages公開表示は未確認。
