# ひと息チャージ｜JavaScriptで押した時刻と離した時刻の差を試す

## ライブデモ

[その場で試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-one-breath-charge/)

押下と解放の時刻の差を範囲で判定する。

## 遊び方・操作

1. スタート後にボタン長押し、1.00〜1.50秒で離す。PCはボタン選択後Space。
2. 1000msと1500msも成功。取り消しは採点しない。
3. 別タブに移ると長押し解除。もう一度で再挑戦。

押下・解放、経過、短すぎ・長すぎ・取消を分離。

[HTML本体](../../docs/demos/papanda-one-breath-charge/index.html)。

## 検査

`node web/papanda-one-breath-charge/test.cjs` — 17項目合格（実JavaScript、模擬DOM・必要に応じ模擬時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
