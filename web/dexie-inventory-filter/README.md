# ブラウザーの備品メモを部署で絞る｜Dexie.js

ブラウザーのIndexedDBへ架空の端末データを保存し、部署名の完全一致で検索する教材です。Dexie.js 4.0.11を使用します。

## 実行方法

- [GitHub Pagesライブデモ](https://papanda925.github.io/Daily-Code-Samples/demos/dexie-inventory-filter/#live)
- 公開HTML: [docs/demos/dexie-inventory-filter/index.html](../../docs/demos/dexie-inventory-filter/index.html)
- 共通デモ実装: [docs/demos/browser-library-labs/daily.js](../../docs/demos/browser-library-labs/daily.js)

Pagesを開いて「実行」を押します。初期値「総務」では端末A、入力を「経理」に変えると端末Bが返ります。存在しない部署名なら空配列です。再読み込み後に再実行し、初回実行で保存されたデータを再び検索できます。

## 仕組み

- `db.version(1).stores({ items: "id,department" })` は、`id`を主キー、`department`を検索用インデックスとして定義します。`++id`ではないため、データには番号を明示します。
- 最初の実行時だけ `bulkPut()` でサンプル2件を登録します。レコードがある場合は再投入しません。
- `where("department").equals(value).toArray()` で、インデックス上の完全一致を検索します。文字列は大文字・小文字を区別し、部分一致ではありません。
- `finally` でDexieの接続を閉じます。

## 検証と制約

JavaScriptの構文、HTML内の設定・操作名・コード片、READMEとの整合を静的に確認しました。GitHub Pagesはブラウザー環境から403となったため、画面表示・DexieのIndexedDB実行・再読み込み後の実機操作は未確認です。実行にはJavaScript、IndexedDB、Dexie.js CDN（esm.sh）への接続が必要です。Mermaid図の描画にも外部接続が必要です。

保存データはブラウザーとサイトのオリジンに属し、他の端末とは同期しません。ブラウザーのサイトデータ削除、プライベートモード、容量制限等で消えることがあります。教材の入力は架空データに限定してください。実際の社員・資産台帳や機密情報は入力しないでください。

## 公式資料

- [Dexie.js Table Schema](https://dexie.org/docs/TableSchema)
- [Dexie.js Table.where()](https://dexie.org/docs/Table/where())
- [Dexie.js WhereClause.equals()](https://dexie.org/docs/WhereClause/equals())
- [IndexedDBの用語と制約（MDN）](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Basic_Terminology)
- [Dexie.js 4.0.11 package.json](https://github.com/dexie/Dexie.js/blob/v4.0.11/package.json)（Apache-2.0）

Dexie.js 4.0.11はApache-2.0ライセンスです.