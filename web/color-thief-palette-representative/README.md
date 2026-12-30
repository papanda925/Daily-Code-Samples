# Color Thief：代表色とパレットを比較

## ライブデモ

[GitHub Pagesで試す](https://papanda925.github.io/Daily-Code-Samples/demos/color-thief-palette-representative/)

教材フォルダーで `python -m http.server 8000 --bind 127.0.0.1` を実行し、`http://127.0.0.1:8000/` を開きます。終了はCtrl+C。見本A/B/Cと2色/4色を切り替え、元の色、代表色、パレットを比べます。CはAと同じ画素数になるよう先頭の青緑と別の橙の画素を交換。2.6.0で原画4色がそのまま返る内部経路では画素の現れる順の影響も確認できます。代表色を「面積最大」と断定しません。自作画素はコード内で生成し、外部の画像は使いません。

## 固定配布

公式v2.6.0の [dist/color-thief.umd.js](https://github.com/lokesh/color-thief/blob/292d5c1c8e87cf122ad8a6a1a5d1ccf6491f0612/dist/color-thief.umd.js)（package.jsonのumd:main）と [MIT原文](https://github.com/lokesh/color-thief/blob/292d5c1c8e87cf122ad8a6a1a5d1ccf6491f0612/LICENSE)を無改変で同梱。タグのpackage-lock.jsonにある量子化依存 @lokesh.dhakar/quantize v1.4.0 の [MIT原文](https://github.com/lokesh/quantize/blob/270c6f81623c3247eed50ba37b9d74d79af7a267/LICENSE) も同梱。公式Git blob SHAとNodeで再計算したSHAが一致。最新バージョンという意味ではなく、この教材で固定した版です。npm tarballとの比較ではありません。

- UMD SHA256：`454828b48362a457360809de93b5f55d9d85b110fd810b9eec7c8ef947ea0d55`
- Color Thief LICENSE SHA256：`4468f5c71227b4b4797f0f4785c8c551ea3c8a643bc6a8738a5aff7baee28b83`
- quantize LICENSE SHA256：`639d422dd08c87098e8efe2f136a3ad97f2169616a7f7805aecd663856be48e4`

Node.js v24.24.0の実ライブラリ（Canvas入力を模擬）と模擬DOMで検査。ブラウザー実描画は未確認です。配置先は `docs/demos/color-thief-palette-representative/` と `web/color-thief-palette-representative/README.md`。
