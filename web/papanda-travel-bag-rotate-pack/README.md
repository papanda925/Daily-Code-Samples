# 旅行かばんの隙間｜JavaScript：形状の回転と占有マスの衝突

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-travel-bag-rotate-pack/)

物の形をマスの集まりで表し、回転した形がはみ出さず重ならないか確かめよう。

## 遊び方

1. 5×5のかばんにL字2個と棒1個を収納。上下左右（1〜4）、回転（5）、置く（6）を使います。
2. ◇は置く前の形、■は収納済み、×は重なり。盤面外へ出る位置でも置くまでは試せます。
3. 置く前に候補座標と拒否理由を確認。3個とも収納で成功、もう一度でリセット。

## 教材の焦点

候補座標・占有数、はみ出しと重なりの判定を別表示。重なりのマスを×で示し、5列を固定。

[HTML本体](../../docs/demos/papanda-travel-bag-rotate-pack/index.html)。HTML単体で動作、外部通信・保存なし。

## 検査

`node web/papanda-travel-bag-rotate-pack/test.cjs` — 37項目合格（実JavaScript、模擬DOM・時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
