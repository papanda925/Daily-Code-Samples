# 吊り橋リレー｜JavaScript：二人の位置と橋を開く条件

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-suspension-bridge-relay/)

二人の位置がそろうと次の行動が許可される仕組みを理解しよう。

## 遊び方

1. Aを進める（1）、Bを進める（2）。初期位置は両方0。
2. AはBが左の0番スイッチを踏む間だけ進めます。BはAが右の2番スイッチに着くまで進めません。
3. 両方2へ到着で成功。Bを先に押して拒否を確かめ、A→A→B→Bで渡ります。

## 教材の焦点

左右スイッチ、AとBの通行許可を別々に表示。到着済みや拒否の理由を明確化。

[HTML本体](../../docs/demos/papanda-suspension-bridge-relay/index.html)。HTML単体で動作、外部通信・保存なし。

## 検査

`node web/papanda-suspension-bridge-relay/test.cjs` — 27項目合格（実際のJavaScriptと模擬DOM・時計）。実ブラウザー、スマホ、Pages公開表示は未確認。
