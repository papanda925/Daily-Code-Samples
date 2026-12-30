# Pica：縮めたラベルの細い輪郭

[ライブデモ](https://papanda925.github.io/Daily-Code-Samples/demos/pica-small-label/)

64→96→48pxで同じ寸法の二方式を比べます。次に赤成分の境界100・180・220を選び、画像ではなく集計のみが変わることを確かめます。これは読みやすさの採点ではありません。

同梱HTML・app.js・vendorを同じ構造で保存。入力は自作RGBA、外部送信・保存なし。Pica 9.0.1 固定、作者版/依存ライセンスは変更していません。

検査：node web/pica-small-label/verify.cjs

57項目合格（実Picaの3サイズの出力、閾値集計、非同期の最後の選択優先、失敗時の非表示、模擬DOM）。実ブラウザー・スマホ・Pages未確認。
