# CSSの文字サイズと画像枠を比べる

[ライブ教材](https://papanda925.github.io/Daily-Code-Samples/demos/css-layout-sizing-check-lab/)

幅が変わるとき、文字サイズがどの範囲に収まるか、同じ画像を違う比率の枠で見せると何が変わるかを体験する教材です。

## 1. clamp

- ビューポート幅を320、800、1600pxに切り替えると、基準16pxでの rem＋vw の期待値は16.8、24、32px。240pxでは16pxの下限です。
- 中央値を 4vw に切り替えると320pxは16px、800pxは32px。基準文字サイズの切替でも比較します。
- 本物の描画時には iframe の内側の getComputedStyle から実測値を読み、期待値と並べます。計算式は preferred と expected、CSS指定文字列は formula を担当します。

## 2. aspect-ratio

- 架空の4:3 SVGを、幅320pxの16:9、4:3、1:1の枠に入れます。高さの期待値は180、240、320pxです。
- cover、contain、fillを選び、画像の見切れ・余白・変形を比較します。枠の寸法を決める aspect-ratio と画像の描画方法を決める object-fit は独立です。
- 一括検査はfont-sizeの8条件、枠寸法の3条件を対象とします。画像のクリッピングや読みやすさは目視で別途確認してください。

## ソースと検証

- [実際のデモHTML](../../docs/demos/css-layout-sizing-check-lab/index.html)：外部画像やライブラリに依存しない自己完結型。SVG画像をデータとして同梱しています。
- `node concepts/css-layout-sizing-check-lab/test.cjs docs/demos/css-layout-sizing-check-lab/index.html` をリポジトリのルートから実行すると、clampの演算・式10項目、構文・選択肢2項目、枠寸法と画像幾何9項目を検査します。これは実ブラウザーのレイアウト実測ではありません。
- 実ブラウザーではライブ教材の「一括検査を実行」で11条件を確認します。実画面の実測と公開サイトの表示は別の確認です。

## 公式資料

- [CSS Values and Units](https://www.w3.org/TR/css-values-4/#comp-func)
- [CSS Box Sizing](https://www.w3.org/TR/css-sizing-4/#aspect-ratio)
- [CSS Images](https://www.w3.org/TR/css-images-3/#the-object-fit)
