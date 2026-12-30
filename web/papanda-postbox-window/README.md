# 郵便ポストの口｜JavaScriptで周期と受付時間を作る

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-postbox-window/)

一周の中で受付が開く時間帯と、受付幅の境界を確かめる。

## 遊び方

1. 受付幅1000msで開始する。
2. 1000以上2000未満で投函。
3. 幅500msに変更して閉じる時刻の違いを確認。

## 教材の焦点

選んだ受付範囲、含む/含まない境界、次の開閉までの時間を表示。投函時刻から再判定。

[HTML本体](../../docs/demos/papanda-postbox-window/index.html)。HTML単体で動作。外部通信・永続保存なし。

## 検査

`node web/papanda-postbox-window/test.cjs` — 11項目合格（実JavaScript、模擬DOM、題材に応じた時計や保存領域）。実ブラウザー・スマホ・Pages公開表示は未確認。
