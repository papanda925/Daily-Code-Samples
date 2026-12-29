# HTMLのtableとscopeで申請集計の交点を見る

## ライブデモ

[GitHub Pagesで試す](https://papanda925.github.io/Daily-Code-Samples/demos/html-table-scope-requests/)

`index.html` を開き、数字または見出しの構造切替ボタンを押します。申請数値は架空。太字の見た目だけと、HTMLの `th scope` を付けた表を比較します。数字ボタンの読み名と交点の再表示はデモの補助で、実際の表の読み上げ動作を再現しません。外部通信なし。

模擬DOM6条件・静的2条件。実ブラウザーと読み上げ、公開URLは未確認。予定配置は `docs/demos/html-table-scope-requests/index.html` と `web/html-table-scope-requests/README.md`。

## 操作の順序

1. 総務の差し戻し2件を確認します。
2. 経理の受理11件を選び、行・列と結果ラベルを見ます。
3. 見出しをtdにする実験で構造だけを変えます。選択は保持されます。

JavaScriptは選択した交点を保持し、現在の表の行・列見出しを強調します。読み上げの再現ではありません。

`node web/html-table-scope-requests/test.mjs` で実教材のJavaScriptを模擬DOMにより確認できます。実ブラウザー・読み上げは未確認です。
