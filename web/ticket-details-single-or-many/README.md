# チケットを2枚、同時に開く？ HTMLだけで開き方を変える

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/ticket-details-single-or-many/)

detailsの標準開閉と同じnameによるグループ化を比べ、同時に開く枚数を選ぶ。

## 遊び方

1. 一度に一枚でA・Bを順に開く。
2. 複数可で2枚とも開く。
3. 両方閉じるでリセット。

## 教材の焦点

開いている公演名、name指定の状態、閉じる操作を追加。ブラウザーの標準開閉・name対応に依存することを表示。

[HTML本体](../../docs/demos/ticket-details-single-or-many/index.html)。HTML単体で動作。外部通信・永続保存なし。

## 検査

`node web/ticket-details-single-or-many/test.cjs` — 12項目合格（実JavaScript、模擬DOM、題材に応じた時計や保存領域）。実ブラウザー・スマホ・Pages公開表示は未確認。
