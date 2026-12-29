# 展示準備の受信箱

## ライブデモ

[GitHub Pages](https://papanda925.github.io/Daily-Code-Samples/demos/mail-list-and-message/)

[練習用HTML](../../docs/demos/mail-list-and-message/index.html)を保存し、狭い幅で件名と「一覧へ戻る」を試し、次に広い幅で一覧と本文を比較します。初期の未読は2件です。実際のメールやアカウントは使いません。代替DOMの検査は実施済み、実ブラウザーは未確認です。

## 仕組み

`selected` は選択中のメールID、`detail` は狭い画面で本文を表示するか、`opened` は既読のIDです。新しい状態表示で、幅・選択中の件名・未読数を一度に確認できます。再読み込みすると初期状態に戻ります。
