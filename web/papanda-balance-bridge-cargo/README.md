# バランス橋｜JavaScriptで左右の重さの差と許容範囲を試す

## ライブデモ

[その場で試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-balance-bridge-cargo/)

左右の荷物を移しても合計を保ち、重さの絶対差を許容範囲へ入れる。

## 遊び方・操作

1. 左へ（1）・右へ（2）で1個を片側から反対へ。合計8のまま。
2. 渡る（3）は左右差2以下なら成功。超過は拒否、再調整可能。
3. 3本の橋を順番に渡れば成功。各橋で荷物の初期配置が変わる。

移動元空の拒否、左右の合計・差・渡れる条件、処理済み橋を表示。

[HTML本体](../../docs/demos/papanda-balance-bridge-cargo/index.html)。

## 検査

`node web/papanda-balance-bridge-cargo/test.cjs` — 26項目合格（実JavaScript、模擬DOM・必要に応じ模擬時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
