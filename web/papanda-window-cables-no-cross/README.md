# 窓辺のケーブル｜JavaScript：経路の座標集合と重なり判定

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-window-cables-no-cross/)

線を一本ずつ伸ばし、既に使ったマスと重ならないかを確かめよう。

## 遊び方

1. Aは左上から右上、Bは左下から右下へつなぎます。上下左右（1〜4）で1マス移動。
2. 線は自分の経路、他の線、他方の終点を通れません。Aを結ぶとBへ自動切り替え。
3. 両方接続で成功。行き止まりになった場合はもう一度でやり直し。

## 教材の焦点

線の先端と経路を示し、盤面外・自分・別線・別終点を分けて拒否、次の一手を予測。

[HTML本体](../../docs/demos/papanda-window-cables-no-cross/index.html)。HTML単体で動作、外部通信・保存なし。

## 検査

`node web/papanda-window-cables-no-cross/test.cjs` — 27項目合格（実JavaScript、模擬DOM・時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
