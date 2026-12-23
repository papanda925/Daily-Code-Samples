# 「3秒後」の表示が4秒になるのはなぜ？ setTimeoutの予約と実行を分けて見る

## ライブデモ

[ブラウザーで操作する](https://papanda925.github.io/Daily-Code-Samples/demos/settimeout-delay-vs-execution/)

公開用HTML配置済み。Pages配信、実ブラウザーの操作は未確認。[HTMLソース](../../docs/demos/settimeout-delay-vs-execution/index.html)を保存して試すこともできます。

## 試し方

3秒のタイマーを、同期処理なしと4秒の同期処理ありで比較します。後者は教材ページの操作が約4秒止まります。前面のタブで一回ずつ試し、他の作業に使わないでください。

依存ライブラリと外部通信なし。実際の実行時刻は端末負荷によって変動。

## 一次資料

- https://html.spec.whatwg.org/multipage/timers-and-user-prompts.html#timers
- https://developer.mozilla.org/ja/docs/Web/API/Window/setTimeout


## 2026-12-23 代用環境の検査

保存HTMLと同じJavaScriptを代用DOM・仮時計で実行。7項目確認。

- PASS: 3秒予約
- PASS: 計測中ボタン無効
- PASS: 実測3000
- PASS: ボタン復帰
- PASS: 同じ予約時間
- PASS: 同期処理後に時計が進む
- PASS: 遅延表示

CSS・実ブラウザーの描画、スマホ操作、Pages配信は未確認。ここでの検査はJavaScriptの操作・状態・計算の確認です。
