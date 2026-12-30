# ImageTracerJS：短い輪郭を残すか比較

## ライブデモ

[GitHub Pagesで試す](https://papanda925.github.io/Daily-Code-Samples/demos/imagetracerjs-sign-pixel-svg/)

教材フォルダーで `python -m http.server 8000 --bind 127.0.0.1`、ブラウザーで `http://127.0.0.1:8000/` を開きます。終了時は Ctrl+C。**短い輪郭を省く**を押し、7→3のpath数と元画像・出力を比べます。外部CDN・入力画像・外部通信・保存は使いません。

画面内に目的・番号付き操作・結果の理由を置きました。四すみの点を残したい場合と不要な場合を比べてください。比較チェックで左上だけ2×2画素に拡大し、同じpathomit=8で残る輪郭が変わるか検査できます。

## 固定配布物

[作者の公式README](https://github.com/jankovicsandras/imagetracerjs/blob/cb0c84a309df5e75614d3b5166cdc77a56f12a98/README.md)でブラウザー向けに指定され、公式package.jsonのmainでもある `imagetracer_v1.2.6.js` を作者GitHubの固定コミットから無改変で同梱。[Unlicense原文](https://github.com/jankovicsandras/imagetracerjs/blob/cb0c84a309df5e75614d3b5166cdc77a56f12a98/LICENSE)も同梱。GitHubのGit blobとNodeで再計算したGit blobが一致。npm tarballとraw URLはこの環境のタイムアウトにより比較していません。

- JavaScript SHA256：`7d777599650c15aa8c1f0ab98d1158749ed8d8b97b417b83e5c69ea246382f40`
- Unlicense SHA256：`60d2c28d19d2bdf7bbaa59829e7a595234265e8111a01ccb74d25d6c4d2d013a`

Node.js v24.24.0の実ライブラリ出力と代替DOMで検査。ブラウザーの実表示は未検証です。

配置：`docs/demos/imagetracerjs-sign-pixel-svg/` にHTML/app/vendor、`web/imagetracerjs-sign-pixel-svg/README.md`。
