# ポスターのインクが背景まで混ざる？ 色を混ぜる範囲を囲う

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/ink-overlay-isolation/)

ブレンド範囲と外の背景色をそれぞれ変更して比べる。

## 遊び方

1. 上の切替でグループを独立。
2. 下の二条件のピンク部分を比較。
3. 背景を暖色に切り替え、影響範囲を見る。

## 教材の焦点

同じ図の比較カードと背景色切替を追加、isolationと背景色を独立操作。CSS実描画未確認。

[HTML本体](../../docs/demos/ink-overlay-isolation/index.html)。HTML単体で動作。外部通信・永続保存なし。

## 検査

`node web/ink-overlay-isolation/test.cjs` — 17項目合格（実JavaScript、模擬DOM、題材に応じた時計や保存領域）。実ブラウザー・スマホ・Pages公開表示は未確認。
