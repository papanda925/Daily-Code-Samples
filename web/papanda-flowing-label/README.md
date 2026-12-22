# 流れるラベル

## ライブデモ

[ゲームを開く](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-flowing-label/)

公開用HTMLを docs/demos/papanda-flowing-label/index.html に配置する教材です。配信反映と実ブラウザー操作は別途確認します。

## 遊び方

注文は★星。順に届く5箱について、各箱が棚へ着くまでの3秒間に、星の箱だけを選びます。丸と三角は見送ります。正しい選択・見送りで各1点。誤選択・見逃しは0点。順番は固定で再挑戦の比較ができます。PCはクリックまたはTabで箱へ移動しEnter・Space、スマホはタップ。

## 教材

[HTMLソース](../../docs/demos/papanda-flowing-label/index.html) は外部ライブラリ・通信・外部素材なし。HTMLのみで動く教材です。

## 検証

同じJavaScript関数を代用DOM・仮時計で21項目確認。

- PASS: star / true → true
- PASS: star / false → false
- PASS: circle / true → false
- PASS: circle / false → true
- PASS: triangle / true → false
- PASS: triangle / false → true
- PASS: 開始前予約なし
- PASS: 開始
- PASS: 移動50%
- PASS: 一致を得点
- PASS: 二重入力無効
- PASS: 第2箱
- PASS: 丸の見送り得点
- PASS: 星を見逃し無得点
- PASS: 違う箱は無得点
- PASS: 完了3点
- PASS: 再挑戦初期化
- PASS: 期限の古いクリックを次箱へ流用しない
- PASS: タブ中断
- PASS: blur中断
- PASS: キーリピート抑止

公開ページ、実ブラウザーの描画・キーボード・タップ・スマホ実機・支援技術は未確認です。イベントが遅延した場合は期限を優先し、旧箱への入力を新箱へ流用しません。

## 出典

- https://tc39.es/ecma262/#sec-isstrictlyequal
- https://www.w3.org/TR/hr-time-3/#dom-performance-now
- https://html.spec.whatwg.org/multipage/interaction.html#activation-behavior
