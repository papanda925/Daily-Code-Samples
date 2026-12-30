# ゆらゆら波止場｜JavaScriptで三角関数による高さと差を試す

## ライブデモ

[その場で試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-floating-dock-sync-height/)

周期的に変化する二つの高さの絶対差を判定する。

## 遊び方・操作

1. スタートで二つの足場が上下。
2. 渡る（1）は高さ差8以下なら成功。
3. 判定瞬間の高さと差を読み、もう一度で初期化。

左・右の高さ、絶対差、可否を同時表示し、一致に近いメーターへ変更。

[HTML本体](../../docs/demos/papanda-floating-dock-sync-height/index.html)。

## 検査

`node web/papanda-floating-dock-sync-height/test.cjs` — 19項目合格（実JavaScript、模擬DOM・必要に応じ模擬時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
