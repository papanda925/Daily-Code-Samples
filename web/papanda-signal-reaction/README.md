# 信号が変わるまで｜JavaScriptで反応時間を測ってみよう

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-signal-reaction/)

合図の前後で状態を区別し、合図が出てから入力を処理するまでを計測する。

## 遊び方

1. 開始後、待って！の間は押さない。
2. 今！の表示後に押す。
3. 早押し・中断と有効な記録を区別し、再挑戦。

## 教材の焦点

直近5回の有効記録と早押し・中断を別集計、記録削除、測定範囲とランダム待ち時間を明示。

[HTML本体](../../docs/demos/papanda-signal-reaction/index.html)。HTML単体で動作。外部通信・永続保存なし。

## 検査

`node web/papanda-signal-reaction/test.cjs` — 15項目合格（実JavaScript、模擬DOM、題材に応じた時計や保存領域）。実ブラウザー・スマホ・Pages公開表示は未確認。
