# まばたき看板｜JavaScriptで厳密等価と条件の優先順位を試す

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-blinking-sign-shape/)

色が変わっても形が丸かどうかを優先して選び、条件と入力を比較する。

## 遊び方

1. 見本は丸。押す（1）、見送る（2）で6枚の看板を判定。
2. 丸なら押す、三角・四角なら見送る。色に関係ありません。
3. 各看板の結果を履歴で確認、6枚終了で再挑戦。

## 教材の焦点

形・色・選択・正誤の履歴を分け、終了後は次の看板を表示せず結果を提示。

[HTML本体](../../docs/demos/papanda-blinking-sign-shape/index.html)。HTML単体で動作。外部通信・永続保存なし。

## 検査

`node web/papanda-blinking-sign-shape/test.cjs` — 24項目合格（実JavaScript、模擬DOM、題材に応じた時計や保存領域）。実ブラウザー・スマホ・Pages公開表示は未確認。
