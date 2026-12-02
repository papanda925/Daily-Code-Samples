# CSS @starting-style：通知カードの初回表示を比較する

通常のtransitionで開始値を持たない初回表示と、@starting-styleで開始値を指定する場合を、同じ架空の通知カードで比較する。CSSの遷移を学ぶ初心者向け。

## ライブデモ

[通知カードを比較する](https://papanda925.github.io/Daily-Code-Samples/demos/css-starting-style-fade-in/)（GitHub Pages反映・公開URLの到達は未確認）

[デモの実コード](../../docs/demos/css-starting-style-fade-in/index.html)

## 実行環境・手順

@starting-style対応ブラウザーを使用。外部ライブラリ・権限・ネット接続は不要（公開ページ取得を除く）。
1. 「開始値を使う」をオンにして「表示／リセット」を押す。
2. カードが現れたら同じボタンを押して隠す。
3. チェックを外して再表示し、動きの差を観察する。
4. OSまたは開発者ツールで動きを減らす設定を有効にして再試行する。

## 期待結果と観察点

|条件|結果|
|---|---|
|開始値あり|透明度0、上方8pxから300msで最終状態へ|
|開始値なし|即時表示|
|動きを減らす設定|即時表示|

## 仕組み・変更実験

通常の .notice は最終状態、@starting-style の .notice.animated は初回表示の開始状態を決める。チェックボックスに応じてクラスを変更しhiddenを外す。再実験ではhiddenを戻す。transitionの .3s を .6s に変えると比較しやすくなる。退出時のアニメーションは対象外。

## 失敗時の確認

動かない場合はチェック、ブラウザー対応、動きを減らす設定、CSS規則の順番を確認。通知が読めれば非対応環境でも基本動作は成立する。

## 安全・検証・出典

外部通信や個人情報の収集・保存・権限要求はない。データは架空。2026-12-03、隔離環境Chromium 144.0.7559.96に掲載HTMLをset_contentで読み込んで実行。開始値ありはopacity=0かつ遷移2件、400ms後opacity=1、なしはopacity=1かつ遷移0件、reduced-motionはopacity=1かつ遷移0件。file: URLによる直接読み込みは環境の管理ポリシーで拒否されたため実施できず。旧版、他ブラウザー、公開URLの到達は未検証。

[MDN @starting-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@starting-style)

## ブログとの対応

「CSS @starting-styleで初回表示をフェードインさせる」の1ファイル比較例を格納した教材。正式記事ID・URLは未確定。
