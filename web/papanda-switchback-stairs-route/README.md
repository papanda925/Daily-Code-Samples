# 折り返す階段｜JavaScript：方向によって変わる遷移表

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-switchback-stairs-route/)

階段の行き先を表にして、上る・下るが必ずしも数字の増減ではない仕組みを理解しよう。

## 遊び方

1. スタートで1階。上る（1）・下る（2）で別の階へ移動します。
2. 5階に着けば成功。たとえば上る→下る→上るは3手です。
3. 階段の行き先表と履歴を見て、より短い道を探せます。もう一度で最初から。

## 教材の焦点

現在階・全階の遷移・手数と経路を表示。階番号を進行率と誤認しないようゴール到達を別表示。

[HTML本体](../../docs/demos/papanda-switchback-stairs-route/index.html)。HTML単体で動作、外部通信・保存なし。

## 検査

`node web/papanda-switchback-stairs-route/test.cjs` — 28項目合格（実JavaScript、模擬DOM・時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
