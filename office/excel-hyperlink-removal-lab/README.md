# Excelのリンク解除：文字と数式を残せる？

セルに付いたリンクと、数式で作ったリンクの違いを見分け、文字を残す操作を選べるようにする。

## ライブデモ

https://papanda925.github.io/Daily-Code-Samples/demos/excel-hyperlink-removal-lab/

## 試す順番

A2を解除し、A3に同じ解除を試す。A3を値にして数式が消えることを確認する。自動変換を切り替えてA5を入力する。

## 仕組み

モデル（model.mjs）が操作ごとの状態と結果を計算し、app.mjs が結果を表に反映します。入力や状態はページ内の架空データだけです。テストはモデルと画面操作の接続をそれぞれ確認します。

架空のセルだけで動く概念模型です。Excelの画面、細かな書式の消失、コピー方法の環境差を再現しません。リンクを開く機能もありません。

## テスト

`node office/excel-hyperlink-removal-lab/test.mjs` と `node office/excel-hyperlink-removal-lab/ui-test.mjs` をリポジトリのルートで実行します。後者は簡易DOMを使った操作検査であり、実ブラウザー描画ではありません。
