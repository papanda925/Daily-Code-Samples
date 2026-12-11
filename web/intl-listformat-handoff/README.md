# Intl.ListFormat：引き継ぎメモの一覧を言語に合わせる

## ライブデモ

- [公開先](https://papanda925.github.io/Daily-Code-Samples/demos/intl-listformat-handoff/)（レビュー版では未配置）
- 手元で試すには、このフォルダーの `index.html` をダウンロードして開きます。ビルド、アカウント、外部接続不要です。

## 試し方

1. 三つの項目を選んだまま英語に切り替え、「すべて」と「どれか」で末尾を比較します。
2. 「すべて」に戻して予算表だけを外し、`Meeting notes and Schedule` になるか見ます。
3. 選択をすべて外して空の状態を確かめます。
4. 「項目とつなぎ文字」を開くと、`formatToParts()` が返す要素と区切りを分けて読めます。

これは一覧の**表示**の教材です。「どれか」を選んでもチェックを一つだけに制限しません。WordPressへの投稿、データ送信・保存は行いません。言語未対応時のスラッシュ区切りは、自然な文章の代わりではありません。

## 自動テスト

`node --test test.mjs`

Node.js 24.24.0 / ICU 78.3で、HTML内の実スクリプトを最小限のDOM代替に接続して7件成功。日本語・英語、2件・1件・0件、未対応の機能・言語を確認しました。実ブラウザーの操作と公開ページの表示は未確認です。

[ECMA-402 ListFormat](https://tc39.es/ecma402/#listformat-objects) / [Unicode CLDRのList Patterns](https://www.unicode.org/reports/tr35/tr35-general.html#ListPatterns)
