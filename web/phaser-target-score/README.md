# ターゲットを押して得点を増やす｜Phaser

画面のターゲットをクリックまたはタップして得点を増やし、ゲームの状態と描画位置を確認する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/phaser-target-score/ （Pages到達・実ブラウザー未確認）
- [HTML](../../docs/demos/phaser-target-score/index.html)
- [JavaScript](../../docs/demos/phaser-target-score/app.js)

## 実行環境
現代的なブラウザー。Phaser 3.80.1 を外部CDNから取得する。ライブラリ実ロードは未確認。ログインや位置情報・カメラ・マイクは不要。ローカルで試す場合はHTMLとapp.jsを同じフォルダーに保存する。必要ならその場所で python3 -m http.server 8000 --bind 127.0.0.1 を起動し http://127.0.0.1:8000/ を開く。終了はCtrl+C。

## 操作
青い四角を押す。別の位置へ移った四角をもう一度押す。代替操作ボタンも試し、リセットする。

## 期待結果
1回ごとに得点が1増え、ターゲットの位置が変わる。リセットすると0に戻る。

## 仕組み
SceneのcreateでRectangleを作り、setInteractiveとpointerdownで入力を受ける。得点を更新しsetPositionでターゲットを移動する。

ゲームの状態を画面そのものに依存させず、得点という変数で管理する。クリックを受けるたびに状態を1回更新し、その状態に応じて次の位置を決める。描画位置を動かすことと得点を増やすことを同じ関数にまとめれば、クリックと代替ボタンで挙動を揃えられる。今回は時間制限や難易度、ランダムな位置決定を設けないため、再現しやすい。ゲームの物理衝突やネットワーク対戦を行うサンプルではない。

## 応用
ミニゲームや操作学習UIの基礎。ランキング送信や個人情報保存は行わない。

## 切り分け
開発者ツールのNetworkでCDN取得を、Consoleで実行エラーを確認する。HTMLとapp.jsの配置を確認する。組織の通信制限を回避しない。条件を初期値に戻して再度操作する。

## 検証・出典
- https://docs.phaser.io/phaser/getting-started/making-your-first-phaser-game
- https://docs.phaser.io/api-documentation/class/gameobjects-rectangle
依存URL：https://cdn.jsdelivr.net/npm/phaser@3.80.1/dist/phaser.min.js
実行可能な構文検査：node --check app.js。生成時の構成確認のみ。Node構文、実ライブラリ、CDN応答、実ブラウザー、モバイル、Pages、WordPress、依存ライセンスの最終確認は未実施。CDNに通常の通信情報は伝わるが、教材コードは入力を外部送信しない。正式納品前に検査する。
