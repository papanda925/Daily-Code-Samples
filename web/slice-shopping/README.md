# 買い物メモの先頭3件だけを表示する：sliceで元のリストを守る

## ライブデモ

[スマホのブラウザーで開く](https://papanda925.github.io/Daily-Code-Samples/demos/slice-shopping/)

初期値の「牛乳,パン,卵,米」では「牛乳 → パン → 卵」が出て、元の一覧には「米」も残ります。「茶,水」なら2件だけ。表示件数を2に変えると、先頭2件になります。

HTMLを保存してローカルで開くこともできます。外部ライブラリやアカウントは不要です。

## 検証

本番デモと同じJavaScriptを代替DOMで8ケース確認。TC39の現行仕様と照合済み。ブラウザー実機と公開到達は別途確認します。

- https://tc39.es/ecma262/multipage/indexed-collections.html#sec-array.prototype.slice
- https://tc39.es/ecma262/multipage/indexed-collections.html#sec-array.prototype.splice
