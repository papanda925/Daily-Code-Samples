# ネオン避けを作ろう。矢印キーとスマホのボタンで、同じマーカーを動かす

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-neon-dodge/)

PCキーとスマホボタンから共通移動処理を呼び、押下・解放・長押しの状態を理解する。

## 遊び方

1. スタート後、左右キー／ボタンでレーンを移動。
2. 長押し・離す・端で止まるを確認。
3. ゲーム内30秒避ければ成功、再挑戦で初期化。

## 教材の焦点

入力中の方向、次の光のレーンと到着までのゲーム時間、別タブの休止・再開を文字で表示。

[HTML本体](../../docs/demos/papanda-neon-dodge/index.html)。HTML単体で動作。外部通信・永続保存なし。

## 検査

`node web/papanda-neon-dodge/test.cjs` — 17項目合格（実JavaScript、模擬DOM、題材に応じた時計や保存領域）。実ブラウザー・スマホ・Pages公開表示は未確認。
