# Excelの条件付き書式：赤と黄色の優先順位

同じ行が二つの条件を満たすとき、順序と評価停止で表示がどう変わるか確かめる。

## ライブデモ

https://papanda925.github.io/Daily-Code-Samples/demos/excel-conditional-format-priority-lab/

## 試す順番

設備Aの色を確認。赤を上に動かす。赤の評価停止をオンにし、太字が消えるか確認。黄色の条件を今日以降に限定する。

## 仕組み

モデル（model.mjs）が操作ごとの状態と結果を計算し、app.mjs が結果を表に反映します。入力や状態はページ内の架空データだけです。テストはモデルと画面操作の接続をそれぞれ確認します。

条件式・単純な塗りつぶし・太字の優先順位を模擬します。Excelの全種類の書式、日付システム、実ファイルは再現しません。

## テスト

`node office/excel-conditional-format-priority-lab/test.mjs` と `node office/excel-conditional-format-priority-lab/ui-test.mjs` をリポジトリのルートで実行します。後者は簡易DOMを使った操作検査であり、実ブラウザー描画ではありません。
