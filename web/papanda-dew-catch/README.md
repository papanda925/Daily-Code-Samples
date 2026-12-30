# 朝露キャッチを作ろう。連続成功と自己ベストは別々に数える

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-dew-catch/)

連続成功と最高記録、それまでの成功合計が別々の値であることを理解する。

## 遊び方

1. 雫が線に来たら受ける。
2. 成功・失敗で三つの数値を見比べる。
3. 全6滴で終了、もう一度で記録をリセット。

## 教材の焦点

連続・最高・成功合計の三カードと何滴目かを表示。雫ごとの判定が一度だけになる処理を維持。

[HTML本体](../../docs/demos/papanda-dew-catch/index.html)。HTML単体で動作。外部通信・永続保存なし。

## 検査

`node web/papanda-dew-catch/test.cjs` — 18項目合格（実JavaScript、模擬DOM、題材に応じた時計や保存領域）。実ブラウザー・スマホ・Pages公開表示は未確認。
