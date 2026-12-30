# 棚板の長さ｜JavaScript：合計の保存と隣接移動の回数

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-bookshelf-minimal-transfer/)

隣の棚へ1冊ずつ移しても本の合計が変わらないことを確認しよう。

## 遊び方

1. 3段の棚に6・2・4冊。1→2（1）、2→1（2）、2→3（3）、3→2（4）で本1冊を移します。
2. 空の棚からは移せません。合計12冊を保ち、各棚4冊で成功。
3. 最短でそろう道と寄り道を比べます。もう一度で初期化。

## 教材の焦点

棚別の不足・余り・合計と移動回数下限を可視化、空棚拒否を分離。

[HTML本体](../../docs/demos/papanda-bookshelf-minimal-transfer/index.html)。HTML単体で動作、外部通信・保存なし。

## 検査

`node web/papanda-bookshelf-minimal-transfer/test.cjs` — 29項目合格（実JavaScript、模擬DOM・時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
