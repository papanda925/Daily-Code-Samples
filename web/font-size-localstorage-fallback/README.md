# 文字サイズの好みだけ保存する。localStorageが使えない場合も操作は続ける

## ライブデモ

[ブラウザーで操作する](https://papanda925.github.io/Daily-Code-Samples/demos/font-size-localstorage-fallback/)

公開用HTML配置済み。Pages配信、実ブラウザーの操作は未確認。[HTMLソース](../../docs/demos/font-size-localstorage-fallback/index.html)を保存して試すこともできます。

## 試し方

標準・大きめを切り替え、保存成功と模擬書き込み失敗を比較します。再読み込みで保存された値だけが復元されます。同じHTTPSオリジンのキーに標準・大きめの二つの値だけを保存し、内容・ログイン情報などは保存しません。

依存ライブラリと外部通信なし。ローカルファイルで保存できるかはブラウザーによって異なる。

## 一次資料

- https://html.spec.whatwg.org/multipage/webstorage.html
- https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage


## 2026-12-23 代用環境の検査

保存HTMLと同じJavaScriptを代用DOM・模擬ストレージで実行。7項目確認。

- PASS: 保存済み復元
- PASS: 失敗でも画面反映
- PASS: 保存値保持
- PASS: 保存成功
- PASS: 取得拒否でも標準表示
- PASS: 書込拒否でも変更
- PASS: 未知値を標準に

CSS・実ブラウザーの描画、スマホ操作、Pages配信は未確認。ここでの検査はJavaScriptの操作・状態・計算の確認です。
