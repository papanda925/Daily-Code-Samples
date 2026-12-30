# Dagreで工程図を縦・横に配置

## ライブデモ

[GitHub Pagesで試す](https://papanda925.github.io/Daily-Code-Samples/demos/dagre-workflow-rank-direction/)

教材フォルダーで `python -m http.server 8000 --bind 127.0.0.1` を実行し、ブラウザーで `http://127.0.0.1:8000/` を開きます。停止はCtrl+C。「上から下」「左から右」の順に押してください。図が横に長いときは図の範囲を左右に移動します。外部CDN・外部通信・入力・個人情報は使いません。

## 固定した配布物

公式タグv2.0.0の [dagre.min.js](https://github.com/dagrejs/dagre/blob/9f8ee8b4ea7f0d2e4f8a3d34653f23eda05fad8d/dist/dagre.min.js)／[対応LEGAL](https://github.com/dagrejs/dagre/blob/9f8ee8b4ea7f0d2e4f8a3d34653f23eda05fad8d/dist/dagre.min.js.LEGAL.txt)／[MIT原文](https://github.com/dagrejs/dagre/blob/9f8ee8b4ea7f0d2e4f8a3d34653f23eda05fad8d/LICENSE)を無改変で同梱。GitHub公式のblob SHAと再計算結果を比較して一致しました。バンドル内のGraphlibは実行時に2.2.4と確認し、[@dagrejs/graphlib公式MIT原文](https://github.com/dagrejs/graphlib/blob/380d5efa1f4ab0904539f046bdba583d14ac2add/LICENSE)はDagreのMIT原文とバイト同一でした。npm tarballのバイト比較ではありません。ソースマップは教材には同梱していません。

- dagre.min.js SHA256：`4fc78bda10ed57b86ea546ddb50499dc37f11442cf57b558773c3394df61ff3c`
- LICENSE SHA256：`6a349742a6cb219d5a2fc8d0844f6d89a6efc62e20c664450d884fc7ff2d6015`
- dagre.min.js.LEGAL.txt SHA256：`9148bffb1e84382a8b6668eeb2b53c6a554341d714fba129856ea5eb350d35f3`
- Graphlib LICENSE SHA256：`6a349742a6cb219d5a2fc8d0844f6d89a6efc62e20c664450d884fc7ff2d6015`（LICENSEと同じ）

Node.js v24.24.0の実ライブラリで向き・箱・配線を確認。SVG実ブラウザー表示は未確認です。配置：`docs/demos/dagre-workflow-rank-direction/` と `web/dagre-workflow-rank-direction/README.md`。

## 配置の比較

縦・横を選択し、段の間隔を43と80で切り替えます。同じ段の箱の間隔nodesepを23と60で変え、分岐する二つの確認箱の中心座標を比較できます。図の座標範囲は変化しても、工程5件・矢印5本の関係を維持します。教材フォルダーで `node test.mjs` を実行すると、固定DagreのSHA256・実配置・模擬DOMの45項目を確認できます。
