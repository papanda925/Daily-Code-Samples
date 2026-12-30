# ひと筆スケート｜JavaScriptで座標の履歴と衝突判定を試す

## ライブデモ

[その場で試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-single-line-skate/)

一筆書きの移動履歴を保存し、壁と以前の軌跡への接触を判定する。

## 遊び方・操作

1. 5×5。左回転（1）、前進（2）、右回転（3）。回転だけでは位置は変化しない。
2. 前進先が盤面外または以前通ったマスなら失敗。開始マスを含め12マスで成功。
3. 次の位置を予測し、軌跡のない道を選ぶ。もう一度でリセット。

前進候補、壁と過去の軌跡との接触理由、履歴を表示。

[HTML本体](../../docs/demos/papanda-single-line-skate/index.html)。

## 検査

`node web/papanda-single-line-skate/test.cjs` — 24項目合格（実JavaScript、模擬DOM・必要に応じ模擬時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
