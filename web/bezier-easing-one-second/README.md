# 同じ1秒、進み方が違う

## ライブデモ


## ローカルで試す

index.html、app.js、vendor/を同じ教材フォルダーへ保存し、そのフォルダーで `python -m http.server 8000 --bind 127.0.0.1` を実行します。ブラウザーで `http://127.0.0.1:8000/` を開きます。終了は端末で Ctrl+C。ESモジュールのためfile:直開きは想定しません。外部通信を実行する作りではありません。

つまみを500 msにすると概算値は50.0／31.5／68.5%。端末の動きを減らす設定は再生より優先し、数値と図は静止状態で試せます。

## 配布物

npm 3.1.0のpackage.jsonがimport先に指定する `src/index.js` を、[公式リポジトリの固定版](https://github.com/gre/bezier-easing/blob/8194659af4c30b67aef3ea8a5a58ed3e56235e46/src/index.js)から無改変で取得。教材上のファイル名のみ `vendor/bezier-easing.mjs` に変更しています。[MITライセンス](https://github.com/gre/bezier-easing/blob/8194659af4c30b67aef3ea8a5a58ed3e56235e46/LICENSE)を同梱。公式タグのGit blobと読み戻しを照合したもので、npm tarballは取得タイムアウトによりバイト比較未実施です。

- 実装SHA256：`bce031b03a821c9b8e63c330209690155cbd4a9a9b8ffa47747ad3a9426c83d4`
- 原文LICENSE SHA256：`32bfd1097d45b41ca6792bf07b389b26ee4045e7f7db28349f4199eef889c516`

公開想定：`docs/demos/bezier-easing-one-second/`（HTML・app・vendor）、`web/bezier-easing-one-second/README.md`。Node数値8群・模擬DOM6条件を確認。ブラウザー描画、実端末、公開URL未確認です。
