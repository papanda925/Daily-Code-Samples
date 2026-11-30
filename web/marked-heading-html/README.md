# Markdownの見出しがどのHTMLになるか見る｜marked

Markdownの先頭に付ける `#` の数で、markedが出力する見出しタグ（`<h1>`〜`<h6>`）がどう変わるかを確かめる教材です。Markdownを書き始めた人や、CMS・手順書のHTML構造を確認したい人向けです。

## ライブデモ

[見出し記号を変えてHTMLを確認する](https://papanda925.github.io/Daily-Code-Samples/demos/marked-heading-html/#live)

## 操作手順

1. 現行のブラウザーでデモを開き、「実行」を押します。
2. 初期値 `# 見出し\n\n- 手順` に対し、結果欄に `<h1>見出し</h1>` と `<ul>` / `<li>` のHTMLが文字として表示されることを見ます。
3. `# 見出し` を `## 見出し` に変えて再実行し、先頭のタグが `<h1>` から `<h2>` に変わることを比べます。
4. `###` まで変え、見出しレベルが出力に反映されることも試します。

### ファイル

- 公開ページ: `docs/demos/marked-heading-html/index.html`
- 実験を実行する共通スクリプト: `docs/demos/browser-library-labs/daily.js`
- Markedの配布ライセンス: `docs/demos/browser-library-labs/vendor/marked-LICENSE.md`

## 仕組みと安全上の注意

デモは `marked@17.0.5` の `marked.parse(value)` でMarkdownをHTML文字列へ変換します。共通の `say()` は結果を `textContent` にセットするため、HTMLはタグとして実行・描画されず、ソース文字列として読めます。画面内の「実装コード」はこの処理を短く抜き出しています。

この教材はMarkdownをHTMLとして安全に表示する方法を示すものではありません。Marked公式READMEは生成HTMLをそのまま信頼せず、DOMへHTMLとして挿入する前にサニタイズするよう注意しています。実際のプレビューで `innerHTML` を使う場合は、DOMPurifyなどのサニタイザーと安全な挿入方法を検討してください。見出しレベルを変える実験では、実データや機密の文書を入力しないでください。

Markedのモジュール本体はリポジトリ内の固定版を読み込みます。Mermaid図の描画には共通スクリプトから外部CDNへの通信が必要です。通信できない場合でも、図の説明とソースを確認できます。公開ページの実表示・ブラウザー操作・CDNの実通信は、この納品では未確認です。

## 期待結果と切り分け

| 入力 | 結果欄で見る出力 |
|---|---|
| `# 見出し` | `<h1>見出し</h1>` |
| `## 見出し` | `<h2>見出し</h2>` |
| `### 見出し` | `<h3>見出し</h3>` |

「実行できませんでした」と表示された場合は、ブラウザーのConsoleでJavaScriptエラーを確認し、ページが同じフォルダーにある `daily.js` と `vendor/marked.mjs` を読み込めているか調べます。図だけ表示されない場合は、Mermaid用CDNへの通信を確認します。HTMLタグが画面上で文字として見えるのは意図した動作です。

## 公式資料・ライセンス

- [Marked 17.0.5 README](https://github.com/markedjs/marked/blob/v17.0.5/README.md) — APIとHTML出力を信頼しないための注意
- [Marked 17.0.5 LICENSE](https://github.com/markedjs/marked/blob/v17.0.5/LICENSE.md) — MIT
- [Mermaid ER diagram / syntax reference](https://mermaid.js.org/intro/syntax-reference.html)
- [Mermaid 11.12.2 LICENSE](https://github.com/mermaid-js/mermaid/blob/mermaid%4011.12.2/LICENSE) — MIT

## 検証状況

Node.js 24.22.3にあるMarked 17.0.5で、`#`、`##`、`###` と初期のリスト入力の変換結果を確認しました。HTMLの初期値・実行ボタン・スクリプト参照・出力先が実装にあることも静的に確認しています。GitHub Pagesでの実表示、ブラウザー操作、Mermaid図の描画、CDN通信は未確認です。
