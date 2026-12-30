# 写真立てモザイク｜JavaScript：隣接マスとつながり判定

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-photo-frame-tile-connectivity/)

青いタイルが辺でつながっているか、左上から実際にたどって確かめよう。

## 遊び方

1. スタートで左上と右下が青。上下左右（1〜4）で選択枠を移動し、塗る／消す（5）で青を切り替えます。
2. 青いマスは辺で接していればつながります。斜めだけはつながりません。両端は固定。
3. 左上から右下へ青だけでたどれたら成功。もう一度で初期化。

## 教材の焦点

探索済み青と孤立青を記号で分け、固定端の拒否、座標と接続数を可視化。

[HTML本体](../../docs/demos/papanda-photo-frame-tile-connectivity/index.html)。HTML単体で動作、外部通信・保存なし。

## 検査

`node web/papanda-photo-frame-tile-connectivity/test.cjs` — 26項目合格（実JavaScript、模擬DOM・時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
