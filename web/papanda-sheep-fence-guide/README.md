# ひつじを追わない牧場｜JavaScriptで条件によって変わる位置の更新を試す

## ライブデモ

[その場で試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-sheep-fence-guide/)

柵を置く側によって羊が逆方向へ一マス移動する条件を作る。

## 遊び方・操作

1. 開始で羊は位置2、牧場は右端4。左に柵（1）／右に柵（2）。
2. 左に置くと羊は右へ、右に置くと左へ。右端4で成功。0より左へ出たら失敗。
3. 動かす方向と柵の場所を区別し、もう一度で最初から。

柵の側と羊の反対方向、次の位置・回数・端の結果を表示。

[HTML本体](../../docs/demos/papanda-sheep-fence-guide/index.html)。

## 検査

`node web/papanda-sheep-fence-guide/test.cjs` — 25項目合格（実JavaScript、模擬DOM・必要に応じ模擬時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
