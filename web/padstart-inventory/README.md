# 備品の番号をゼロ埋めして桁をそろえる

## ライブデモ

[備品番号の4桁ラベルを試す](https://papanda925.github.io/Daily-Code-Samples/demos/padstart-inventory/)

「7・短い」では `0007` の先頭に「追加」が三つ出ます。「123・短い」と「0123・4桁」は同じ `0123` に見えますが、追加はそれぞれ1個と0個です。「12345・長い」の結果は `12345` のままです。

`raw.padStart(4, '0')` は4文字に足りない分だけ先頭を補います。備品番号は数値に変換せず、文字列として扱います。表示用のラベルだけを作り、既存の番号を書き換えません。入力はすべて端末内で処理します。

[HTMLとJavaScript](../../docs/demos/padstart-inventory/index.html)。デモのJavaScriptでボタン4例と手入力8例を検証しました。GitHub Pagesの画面操作は別途確認します。

[ECMAScript仕様：String.prototype.padStart](https://tc39.es/ecma262/multipage/text-processing.html#sec-string.prototype.padstart)
