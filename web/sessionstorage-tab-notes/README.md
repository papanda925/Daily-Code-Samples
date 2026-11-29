# 一時入力の保存範囲を再読み込みと別タブで確認する｜sessionStorage

同じブラウザーでページを再読み込みしたとき、入力が残るかを確認し、別タブと保存範囲を比べる教材です。ブラウザー標準のWeb Storage APIを使います。

## ライブデモ

[sessionStorageの保存範囲を試す](https://papanda925.github.io/Daily-Code-Samples/demos/sessionstorage-tab-notes/#live)

## 操作手順

1. デモを開き、「実行」を押します。結果欄に「保存した値はありません。」と表示されます。
2. 「実験する値」を「再読み込み後も確認するメモ」などへ変更し、「保存」を押します。
3. ページを再読み込みします。入力欄は初期値に戻りますが、もう一度「実行」を押すと、保存した値が結果欄に表示されます。このデモはStorageから値を読みますが、入力欄へ自動復元する処理はありません。
4. 新しいタブを開き、アドレス欄にライブデモのURLを直接入力します。「実行」を押すと、新しい独立セッションでは通常「保存した値はありません。」になります。
5. 元タブへ戻り、「削除」を押してデモ用のキーを消します。

タブ複製やリンクからの新規タブでは、openerからsessionStorageの初期コピーを受け取る場合があります。比較ではタブ複製を使わず、新規タブのアドレス欄へURLを入力してください。

## 仕組み

デモは固定キー `DailyCode52` に `input.value` を保存します。読み込み時にそのキーを `getItem()` で読み、保存ボタンで `setItem()`、削除ボタンで `removeItem()` を呼びます。データは同じオリジンかつ同じトップレベル閲覧コンテキストのページで使われ、再読み込みやページ復元をまたいで残ります。タブを閉じるとそのページセッションは終了します。

## 実務上の注意

- sessionStorageは長期保存やバックアップではありません。必要な情報は明示的に別の仕組みへ保存してください。
- JavaScriptから読めるため、認証情報や機密情報を置かないでください。同一オリジンで動くスクリプトもアクセスできます。
- 保存が禁止されている環境では取得時にSecurityError、容量やブラウザー設定によりsetItem()が失敗する場合があります。
- このサンプルは教材用の架空メモだけを保存します。第三者へ送信しません。Mermaid図の描画ではCDN通信を使います。

## 実装と公式資料

- [デモHTML](../../docs/demos/sessionstorage-tab-notes/index.html)
- [共通JavaScript](../../docs/demos/browser-library-labs/daily.js)
- [MDN: Window.sessionStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage)
- [WHATWG HTML Standard: Web storage](https://html.spec.whatwg.org/multipage/webstorage.html)
- [Mermaid 11.12.2 MIT License](https://github.com/mermaid-js/mermaid/blob/mermaid%4011.12.2/LICENSE)

## 検証範囲

HTMLの#live/#input/#runとsettings ID 52、共通ランナーのgetItem/setItem/removeItem、実験欄との値の流れをソースで静的確認しました。JavaScript構文とHTML構造の検査を実行します。ライブPagesでの保存、再読込、新規タブ、opener動作、ブラウザー別挙動、Mermaid描画はこのREADME改訂では未検証です。
