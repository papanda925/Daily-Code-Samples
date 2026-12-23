# 郵便ポストの口

## ライブデモ

[ブラウザーで操作する](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-postbox-window/)


## 実行方法

[HTMLソース](../../docs/demos/papanda-postbox-window/index.html) をダウンロードしてブラウザーで開きます。依存ライブラリ・通信・外部素材・ログインなし。文字とCSSのオリジナル教材です。公開用HTMLは配置済みです。Pagesの配信・ブラウザー実機は未確認です。

受付時間を選択 → 開始 → 受付中に投函 → 成否と判定時の位相を確認 → 再挑戦。PCはTab・Enter・Space、スマホはタップ。ルールは共通です。

周期3,000 ms、開始位置1,000 ms、受付長1,000または500 ms、制限12秒。終了境界は含みません。実物のポストの操作を説明するものではありません。

## 検証

保存するHTMLと同一のmount関数をJavaScript環境の代用DOM・仮時計で実行しました。結果は以下の22項目です。

- PASS: 999/1000 ms = false
- PASS: 1000/1000 ms = true
- PASS: 1999/1000 ms = true
- PASS: 2000/1000 ms = false
- PASS: 2999/1000 ms = false
- PASS: 3000/1000 ms = false
- PASS: 4000/1000 ms = true
- PASS: 1499/500 ms = true
- PASS: 1500/500 ms = false
- PASS: 12000ms deadline
- PASS: start waits
- PASS: start
- PASS: open drawn
- PASS: success
- PASS: no second post
- PASS: restart reset
- PASS: closed failure
- PASS: short window excludes end
- PASS: time out
- PASS: hidden interrupts
- PASS: blur interrupts
- PASS: repeat blocked

実ブラウザーでの描画・キーボード・タップ、スマホ実機、支援技術、公開ページ、Mermaidレンダリングは未確認です。動作確認時は狭い画面、開始から投函までのTab移動、連打、画面遷移後の中断を確認してください。表示と入力処理の時刻には差があり得ます。

## 変更の実験

受付時間を変えても周期と開く位置は同じです。結果欄の判定値を比較してください。
