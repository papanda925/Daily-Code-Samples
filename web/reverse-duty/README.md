# 清掃当番を最後の班から確認する：reverseで元の順番を残す

## ライブデモ

[スマホのブラウザーで開く](https://papanda925.github.io/Daily-Code-Samples/demos/reverse-duty/)

結果の1番に「床」が移っても、元の並びは「机 → 窓 → 床」のまま。次に「受付,倉庫」を押すと「倉庫 → 受付」です。1件なら見た目は変わりません。

HTMLを保存してローカルで開くこともできます。外部ライブラリやアカウントは不要です。

## 検証

本番デモと同じJavaScriptを代替DOMで8ケース確認。TC39の現行仕様と照合済み。ブラウザー実機と公開到達は別途確認します。

- https://tc39.es/ecma262/multipage/indexed-collections.html#sec-array.prototype.reverse
- https://tc39.es/ecma262/multipage/indexed-collections.html#sec-array.prototype.slice
