# 屋台のひっくり返し｜45〜65なら成功！ JavaScriptで範囲を判定

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-stall-flip/)

成功する数の範囲に端の値を含める条件を、焼き色メーターで確かめる。

## 遊び方

1. 焼き始める。
2. 表示45〜65で返す。
3. 44・45・65・66の境界と時間切れを比べ、もう一度。

## 教材の焦点

現在表示が帯の前・中・後かを文字表示、実判定関数で境界4値を比較、時間切れと押下結果を分離。

[HTML本体](../../docs/demos/papanda-stall-flip/index.html)。HTML単体で動作。外部通信・永続保存なし。

## 検査

`node web/papanda-stall-flip/test.cjs` — 11項目合格（実JavaScript、模擬DOM、題材に応じた時計や保存領域）。実ブラウザー・スマホ・Pages公開表示は未確認。
