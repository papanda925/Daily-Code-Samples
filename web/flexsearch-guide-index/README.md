# FlexSearch：架空の手順書を検索

[ライブデモ](https://papanda925.github.io/Daily-Code-Samples/demos/flexsearch-guide-index/)

## 試す順番

1. 返却：見出し0件・索引1件。
2. 備品：両方2件。
3. 返す：見出し1件・索引0件。
4. 空白あり・なしを比較。
5. 案内Aの terms に返すを追加して再読み込み。

教材は docs/demos/flexsearch-guide-index にあります。index.html と vendor/ を同じ構成で配置してください。

ライブラリはタグ0.8.2（ソース表記0.8.200、コミット 103f617ad5ce4a8c6d528454abcdb5ed2c77b4aa）の配布物とLICENSEを変更せず同梱しています。

テスト：node web/flexsearch-guide-index/test.cjs docs/demos/flexsearch-guide-index/index.html docs/demos/flexsearch-guide-index/vendor/flexsearch.light.min.js

52項目（実ライブラリ、模擬DOM）合格。実ブラウザー・Pages未検証。
