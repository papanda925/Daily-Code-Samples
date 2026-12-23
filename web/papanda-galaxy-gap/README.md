# 銀河のすき間

## ライブデモ

[ゲームを開く](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-galaxy-gap/)

公開用HTMLを docs/demos/papanda-galaxy-gap/index.html に配置する教材。配信と実ブラウザー操作は別途確認します。

## 遊び方

4×4の盤面で4種類のピースを1回ずつ置きます。ピースを選択、必要に応じて90°回転、配置の左上のマスを選択。穴は占有しません。16マスすべて覆うと完成。1手戻す・最初からを使えます。PCはクリックまたはTabとEnter/Space、スマホはタップ。時間制限なし。

## 教材

[HTMLソース](../../docs/demos/papanda-galaxy-gap/index.html) は外部通信・素材・依存ライブラリなし。盤面マスクは16ビット、番号は行優先で0〜15。ビットANDで衝突、ORで配置。盤外はビット化前に拒否。

## 検証

同一JavaScript関数を代用DOMで17項目検査。

- PASS: 環の8マス
- PASS: 穴のビットは0
- PASS: 重複検出
- PASS: 盤外の拒否
- PASS: 回転で縦3マス
- PASS: 回転4回で元に戻る
- PASS: 初期状態
- PASS: 環配置
- PASS: 重複時状態保持
- PASS: 穴の小星
- PASS: 盤外時状態保持
- PASS: 回転して縦列配置
- PASS: 全16マス
- PASS: 完了後入力無効
- PASS: 直前取り消し
- PASS: 再配置で完成
- PASS: 初期化

実ブラウザーの描画、スマホ実機・支援技術・公開ページは未確認です。

## 出典

- https://tc39.es/ecma262/multipage/ecmascript-language-expressions.html#sec-binary-bitwise-operators
- https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-numberbitwiseop
- https://html.spec.whatwg.org/multipage/interaction.html#activation-behavior
