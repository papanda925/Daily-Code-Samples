# 一覧の絞り込み条件をURLで共有する｜URLSearchParams

この教材では、入力した部署名をURLの `department` クエリへ保存し、ページを開き直したときに入力欄へ復元します。対象読者は、URLのクエリ文字列を使って検索条件を共有したいJavaScript初学者です。画面内の架空入力だけを扱い、実際の一覧データは検索しません。

## ライブデモ

[URLに条件を保存して復元する](https://papanda925.github.io/Daily-Code-Samples/demos/urlsearchparams-filter/#live)

- [実装HTML](../../docs/demos/urlsearchparams-filter/index.html)
- [共通JavaScript](../../docs/demos/browser-library-labs/daily.js)
- [ローカル検査](./verify-demo.cjs)

図の描画には固定版Mermaid 11.12.2を外部から読み込みます。ボタンの処理はMermaidとは独立しています。MermaidはMITライセンスです。通信ログは監査していません。

## 実行環境と操作

現行のデスクトップ／モバイルブラウザーで開きます。デモは入力値をネットワークへ送信しません。

1. ライブデモを開き、「実行」を押します。入力欄に「総務 & 経理」と表示されます。
2. 「この条件で開く」リンクを確認します。出力には `department=` を含むクエリ文字列が表示されます。
3. 生成リンクをクリックします。ページが再読込され、入力欄に「総務 & 経理」が戻ることを確認します。
4. 「実行」を押してから、「営業 + 企画」に変更してもう一度生成リンクを開きます。空白やプラス記号を含む値も同じ文字列に戻ります。
5. アドレスバーの値を手で比較する場合は、`department=営業+%26+企画` と `department=営業%2B企画` を試します。前者の + は空白、後者の %2B は文字としての + です。

### 期待結果

| 入力欄 | URLの見え方 | 開き直した後 |
|---|---|---|
| 総務 & 経理 | 空白は +、アンパサンドは %26 を含む形に符号化 | 総務 & 経理 |
| 営業 + 企画 | 文字の + は %2B に符号化 | 営業 + 企画 |

日本語の部分はUTF-8に基づくパーセント表現になります。URL上の表記と、get()で得る値を混同しないでください。

## 仕組み

共通JavaScriptは、現在のページURLからURLオブジェクトを作り、searchParams.set("department", value)で値を設定します。ブラウザーがクエリ表記を直列化し、生成リンクのhrefにします。ページを開き直したとき、ランナーはsearchParams.get("department")を入力欄へ戻します。

URLSearchParamsに渡す値は、%26のように自分で符号化せず、元の文字列を渡します。仕様に任せることで & をパラメーター区切りと混同せず、+や空白も往復できます。URLSearchParams.set()は同じ名前のパラメーターが複数ある場合、値を一つに置き換えます。

このデモは「条件をURLで保持し、再読込後に復元する」体験です。実際の商品一覧や部署一覧を絞り込む機能、サーバー検索、共有相手の権限管理は実装していません。実アプリでは復元した値を使って画面データを別途絞り込みます。

## 条件を変えて比べる

「総務 & 経理」から「営業 + 企画」に変えて結果を比べます。アンパサンドを値へ直接足すと、URL上では次のパラメーターの境界と解釈されます。URLSearchParamsでsetすると、値内の & は符号化され、getでは元の & に戻ります。

空白の表記はURLSearchParamsの直列化で + になります。URLに手入力した生の + は空白と読まれます。実際のプラス記号を保つときは %2B を使うか、URLSearchParamsへ元の + を値として渡してください。パーセント表記を事前にエンコードしてからsetすると、%がさらに符号化されるので避けます。

## 失敗時の切り分け

- **再読込後に値が戻らない**：URLに `department=` があるか、スペルと大文字小文字を確認します。パラメーターがないときはデモ初期値が使われます。
- **空白がプラス記号になった**：URL文字列では空白が + で表現されます。ページに復元された入力値で確認してください。
- **&以降が別の値に見える**：値をURL文字列へ直接連結していないか確認し、元の入力をset()へ渡します。
- **リンクをクリックしても復元しない**：ページを再読込したか、ブラウザーのアドレスバーに生成URLが表示されたか確認します。
- **図だけ表示されない**：Mermaidの外部読み込みを確認します。図が描画されなくてもURL処理とは別です。

## 実務での使い方と制約

URLは画面状態の共有・ブックマーク・再読み込み後の復元に向きます。複数条件なら、検索条件の各項目を別パラメーターにし、既定値をどう扱うか決めます。複数値の同名パラメーターを使うならget()は最初の値だけを返すため、getAll()を選ぶケースがあります。

URLのクエリは履歴、アクセスログ、リンク先へのRefererなどに残る可能性があります。パスワード、個人情報、社外秘の検索語や識別子をURLへ入れないでください。URLは「値を隠す仕組み」ではなく、改ざんもできます。受信値は入力検証し、認可判断や秘密情報に使わないでください。

## 安全性と検証

このデモは入力内容を保存・送信せず、架空の部署名を使います。共有ライブラリーのMermaid図描画には外部通信があります。外部通信ログとGitHub Pagesのレスポンスヘッダーは未監査です。

Node.jsのURLSearchParamsを使った文字列往復検査とHTML静的検査を実行しました。GitHub Pages上の表示、実ブラウザーでの入力・リンク操作、Mermaid描画は未確認です。未確認の範囲はブラウザーで別途確かめてください。

## 公式資料

- [WHATWG URL Standard](https://url.spec.whatwg.org/)
- [MDN: URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams)
- [MDN: URLSearchParams constructor](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams/URLSearchParams)
- [MDN: URLSearchParams.set()](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams/set)
- [MDN: URLSearchParams.get()](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams/get)
- [MDN: Referer header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referer)
- [Mermaid 11.12.2 LICENSE](https://github.com/mermaid-js/mermaid/blob/mermaid%4011.12.2/LICENSE)
- [Mermaid 11.12.2 LICENSE](https://github.com/mermaid-js/mermaid/blob/mermaid%4011.12.2/LICENSE)

## ブログとの対応

関連するDaily Code記事ID: 20261129-50-02。記事ではURLのクエリを使う理由と注意点を解説し、このREADMEと実装では空白・アンパサンド・プラス記号の往復を操作します。
