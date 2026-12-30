# 動かなくても伝わる。ライブ告知カードの動きを切り替える

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/concert-card-motion-choice/)

端末の動きを減らす設定とページ側の選択を比較し、情報を変えず動きだけ調整する。

## 遊び方

1. 告知を出して閉じる。
2. 動きを減らしてもう一度開く。
3. 端末の設定・ページの設定・最終結果を読む。

## 教材の焦点

端末設定とページ設定を別表示、有効状態とカード開閉を区別し、システムの減少設定を上書きしない。

[HTML本体](../../docs/demos/concert-card-motion-choice/index.html)。HTML単体で動作。外部通信・永続保存なし。

## 検査

`node web/concert-card-motion-choice/test.cjs` — 12項目合格（実JavaScript、模擬DOM、題材に応じた時計や保存領域）。実ブラウザー・スマホ・Pages公開表示は未確認。
