# 領収書の店名を紙の並びだけ変えて比べる

## ライブデモ

[ライブデモ](https://papanda925.github.io/Daily-Code-Samples/demos/few-shot-receipt-layout/)で店名とレジの行順を変更し、先頭位置と店名ラベルの規則を比較します。画面には正解、抽出結果、判定、結果の理由を並べます。末尾の2枚の比較では同じ店名で行順だけが異なることを確かめられます。

`node verify.mjs` を実行。Node.js 24.24.0で8件通過。各行の列は「入力群 / 固定位置ルール / 店名ラベルルール」。通常3/3、入れ替え0/3、店名なし0/1、店名複数0/1のペアが出ます。例: `swapped 0 3` は入れ替え3件のうち、固定ルール0件、ラベルルール3件。

`prompt-comparison.txt` は未実行の案です。学習やAI API、OCR、ファイル、ネットワークを使用しない参照コードの実測と混同しないでください。実際の領収書は用意不要です。

ライブ教材の検査：リポジトリのルートで `node javascript/few-shot-receipt-layout/test-live.mjs`。
