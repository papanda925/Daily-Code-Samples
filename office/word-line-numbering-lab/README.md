# Wordの行番号：ページ・セクション・表

行番号が文章の表示位置で変わること、ページやセクションで振り直す違いを理解する。

## ライブデモ

https://papanda925.github.io/Daily-Code-Samples/demos/word-line-numbering-lab/

## 操作

番号方式を連続からページごと・セクションごとへ変更し、用紙幅も狭くして番号の移動を比べる。表の中の番号と本文の番号を区別する。

固定ページの仮想文書を文字数で折り返す模型です。実際のWordのページ組版、フォント、段落抑制、印刷は再現しません。

## コードとテスト

モデルは選択された条件から結果を計算し、app.mjsが結果を表とメッセージに出します。モデルと画面の責務を分けることで、表示を変えても結果の計算を検査できます。

リポジトリのルートで `node office/word-line-numbering-lab/test.mjs` と `node office/word-line-numbering-lab/ui-test.mjs` を実行します。後者は簡易DOMであり、実際のブラウザーの表示検査ではありません。
