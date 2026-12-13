# 品名の空白、どこまで消える？

## ライブデモ

[前後と途中の空白を見比べる](https://papanda925.github.io/Daily-Code-Samples/demos/trim-label/)

「前後＋途中」を押すと、両端の空白に点線、A と B の間の空白に実線が付きます。処理後の行には、途中の空白だけが残ります。次に「途中だけ」「空白だけ」を押すと、削除がゼロの場合と結果が空文字になる場合を比べられます。

## 仕組み

`source.trim()` は両端の空白を除いた新しい文字列を返します。元の入力や途中の空白は変えません。すべての不可視文字を除く処理でもありません。見た目をそろえるために元データを上書きするのではなく、照合に使う値を別に作ってから確認します。

[HTML と JavaScript](../../docs/demos/trim-label/index.html) に必要な処理がすべて入っています。入力はブラウザーの中だけで処理し、サーバーへ送信しません。ローカルで試す場合は、HTML を保存してブラウザーで開きます。

## 検証

デモと同じ JavaScript を使い、前後と途中、途中だけ、空白だけ、未入力、ゼロ幅スペース、絵文字と全角空白、HTML のように見える文字列の7ケースを確認しました。公開先の画面表示・スマホでの操作はこの検証とは別です。

[ECMAScript の String.prototype.trim](https://tc39.es/ecma262/multipage/text-processing.html#sec-string.prototype.trim)
