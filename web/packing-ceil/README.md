# 23冊の資料を送るには何箱？

## ライブデモ

[冊数と箱の内訳を比べる](https://papanda925.github.io/Daily-Code-Samples/demos/packing-ceil/)

箱の容量は10冊のまま、「20冊・ぴったり」と「23冊・余る」を切り替えます。20冊なら満杯2箱、23冊なら満杯2箱に余り3冊の箱を1つ足します。冊数と箱の容量は手入力で変えることもできます。

## 仕組み

必要な箱数は `Math.ceil(冊数 / 容量)` です。結果の内訳は、割り算の整数部分を満杯の箱、余りが正なら追加の箱1つとして表示します。0冊は0箱ですが、箱の容量が0冊なら入力エラーです。実際の発送では寸法と重量も確認してください。

[実装ファイル](../../docs/demos/packing-ceil/index.html) を保存してブラウザーで開いても試せます。入力値は送信しません。

改良版の JavaScript を代替 DOM で6ケース検査しました。GitHub Pages の URL は閲覧できたとの報告があります。

[ECMAScript の Math.ceil](https://tc39.es/ecma262/multipage/numbers-and-dates.html#sec-math.ceil)
