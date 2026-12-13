# 会議室名を案内文で一括変更する：replaceAllで置換漏れを防ぐ

## ライブデモ

[スマホのブラウザーで開く](https://papanda925.github.io/Daily-Code-Samples/demos/replaceall-notice/)

初期値は「会議室Bで集合。会議室Bで解散。」となり、一致は2件です。「会議室Ａで受付。」のＡは全角なので一致は0件で、文は変わりません。「会議室Bで待機。」も0件です。

HTMLを保存してローカルで開くこともできます。外部ライブラリやアカウントは不要です。

## 検証

本番デモと同じJavaScriptを代替DOMで7ケース確認。TC39の現行仕様と照合済み。ブラウザー実機と公開到達は別途確認します。

- https://tc39.es/ecma262/multipage/text-processing.html#sec-string.prototype.replaceall
