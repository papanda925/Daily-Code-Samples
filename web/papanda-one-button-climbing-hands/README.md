# 一ボタン山登り｜JavaScriptで真偽値の反転と交互の入力を試す

## ライブデモ

[その場で試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-one-button-climbing-hands/)

一つのボタンで右手・左手の状態を反転し、必要な手と一致したときだけ登る。

## 遊び方・操作

1. スタート。手を出す（1）で右・左を交互に入れ替える。
2. 棚の指定と手が一致すると1段進む。不一致でも手だけ切り替わる。
3. 6段登れば成功。次に出す手を確認、もう一度で初期化。

現在・次の手と棚の要求・次の操作の結果、段数を別表示。

[HTML本体](../../docs/demos/papanda-one-button-climbing-hands/index.html)。

## 検査

`node web/papanda-one-button-climbing-hands/test.cjs` — 23項目合格（実JavaScript、模擬DOM・必要に応じ模擬時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
