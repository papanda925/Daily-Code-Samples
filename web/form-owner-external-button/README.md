# form属性で、外側のボタンをフォームに結び付ける

ボタンを動かさず、`form` 属性だけを変えて、「どのフォームが反応し、どの値が集まるか」を確かめます。

## ライブデモ

[フォーム外のボタンを試す](https://papanda925.github.io/Daily-Code-Samples/demos/form-owner-external-button/)

## まず試す

1. [完成教材の `index.html`](../../docs/demos/form-owner-external-button/index.html) を保存し、JavaScriptを有効にしたブラウザーで開く。
2. 選択欄を `orders` のままにし、同じ外側ボタンを押す。期待結果は `request = REQ-104`。
3. 選択欄だけを `stock` に変え、同じボタンを押す。期待結果は `item = BOX-22`。元に戻すと再び依頼番号が出る。

## ここを見る

ボタンの所属は `HTMLButtonElement.form` を読みます。送信イベントが発生したフォームを `FormData(form)` に渡します。JavaScriptは選択を `form` 属性へ反映し、値を表示します。送信先の手作業による振り分けはありません。

## 1か所変える

- ［属性を外す］または［存在しない ID を指定する］：所属なし。外側のボタンが送信イベントを起こさない。
- `stock` を選び、備品番号だけを消す：所属は `stock` のまま、必須入力の不足として扱う。番号を戻すと候補が出る。

## 仕事で使うなら

共通操作欄やスマホ向けに位置を組み替えるとき、ボタンの名称と対象フォームをそろえます。HTMLの `form` と `id`、取得した項目名を一緒に点検します。実送信する画面には、サーバーでの入力検証と権限確認を別に設けます。

## 注意点と検証

- 架空データのみ。外部ライブラリ、CDN、API、ネットワーク送信、ストレージは不要。送信イベントは `preventDefault()` で止め、CSPの `form-action 'none'` を併用。JavaScriptが無効なら初期状態のボタンは無効。
- Node.js v24.24.0の模擬DOMで表示処理7ケース（orders、stock、属性なし、不在ID、入力不足、文字列をHTMLに解釈させない表示、元へ戻す）を確認。ブラウザー固有のフォーム結び付け、画面表示、Pages/WPは実測していません。
- 公開用配置：`docs/demos/form-owner-external-button/index.html`。教材説明の配置：`web/form-owner-external-button/README.md`。1枚のHTMLとREADMEのみで、依存ファイルはありません。

公式仕様：[フォームへの関連付け](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#association-of-controls-and-forms)・[button要素](https://html.spec.whatwg.org/multipage/form-elements.html#the-button-element)・[FormData](https://xhr.spec.whatwg.org/#dom-formdata-formdata)。
