# Wordの文字数：数える範囲と空白

タイトルを含めるか、空白を含めるかで結果が変わることを確かめる。

## ライブデモ

https://papanda925.github.io/Daily-Code-Samples/demos/word-character-count-scope-lab/

## 試す順番

全体と本文の範囲を切り替え、空白を含める場合と除く場合の数字を比較する。

固定された短文のUnicodeコードポイントを数える模型です。改行・半角空白以外の空白、Wordの日本語単語数、脚注・絵文字・組版は再現しません。

## テスト

model.mjsは条件から結果を計算し、app.mjsで文字列と結果を表示します。

`node office/word-character-count-scope-lab/test.mjs` と `node office/word-character-count-scope-lab/ui-test.mjs` をルートで実行します。後者は簡易DOMでの操作確認です。
