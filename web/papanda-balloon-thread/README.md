# 風船の毛糸

## ライブデモ

[ゲームを開く](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-balloon-thread/)

公開用HTMLを docs/demos/papanda-balloon-thread/index.html に配置する教材。配信反映・実ブラウザーの操作は別途確認します。

## 遊び方

開始 → 6秒以内に点線枠のひもをクリックまたはタップ → 成功。本体は失敗、背景は無効。上端到達で終了。PCのキーボードはTabでひもへ移動しEnterまたはSpaceで選択できます。キーボードは空間的な狙いを競う操作ではありません。

## 教材

[HTMLソース](../../docs/demos/papanda-balloon-thread/index.html) は単体で実行できます。CSSのひもは3pxですが、ボタンの判定枠は52×56 CSS pxです。ブラウザーのイベント対象を、closestでボタンに解決します。通信・外部素材・アカウント・セーブなし。

## 確認

HTMLと同じ関数を代用DOM・仮時計で検査。21項目合格。

- PASS: thread / 0 → caught
- PASS: thread / 5999 → caught
- PASS: thread / 6000 → expired
- PASS: body / 100 → wrong
- PASS: body / 6000 → expired
- PASS: 背景 / 100 → ignore
- PASS: 背景 / 6000 → expired
- PASS: 開始前は予約なし
- PASS: 開始で各ボタン有効
- PASS: 移動位置25%
- PASS: 背景クリック無効
- PASS: 外部要素拒否
- PASS: ひもの子要素から成功
- PASS: 終了後の追加入力拒否
- PASS: 再挑戦位置50%
- PASS: 本体は失敗
- PASS: 期限で終了
- PASS: 描画前の期限も優先
- PASS: タブ中断
- PASS: blur中断
- PASS: 繰り返しキー抑止

実ブラウザーのヒットテスト・表示・スマホ実機・支援技術・公開ページは未確認。実機では点線の内外、本体とひもの境界、狭い画面、タブ移動も確かめてください。

## 出典

- https://dom.spec.whatwg.org/#dom-element-closest
- https://html.spec.whatwg.org/multipage/interaction.html#activation-behavior
- https://www.w3.org/TR/hr-time-3/#dom-performance-now
