# ダッシュボードのカードを並べ替える｜GridStack

架空のダッシュボードカードをドラッグして配置し、グリッド座標の保存形式を確認する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/gridstack-dashboard-layout/ （Pages到達・実ブラウザー未確認）
- [HTML](../../docs/demos/gridstack-dashboard-layout/index.html)
- [JavaScript](../../docs/demos/gridstack-dashboard-layout/app.js)

## 実行環境
現代的なブラウザー。GridStack 10.3.1 を外部CDNから取得する。ライブラリ実ロードは未確認。ログインや位置情報・カメラ・マイクは不要。ローカルで試す場合はHTMLとapp.jsを同じフォルダーに保存する。必要ならその場所で python3 -m http.server 8000 --bind 127.0.0.1 を起動し http://127.0.0.1:8000/ を開く。終了はCtrl+C。

## 操作
A、B、Cのカードを移動する。配置の数値を確認し、入れ替えボタンと初期配置ボタンを試す。

## 期待結果
カードの配置に合わせてx、y、w、hが変化する。初期配置へ戻すと元の座標になる。

## 仕組み
GridStack.initでグリッドを作り、addWidgetでカードを登録する。changeイベントとsaveで配置を取得し、loadで初期配置へ戻す。

画面のピクセル位置ではなく、列と行の単位でカードの位置を管理する。xとyは配置、wとhは列数と行数を表す。画面幅が変わると同じグリッド座標でも表示上のピクセル幅が異なる。保存するのはカードの内容そのものではなく、今回の教材ではIDと配置情報だけである。リロードによる保存は実装していない。ドラッグ操作が難しい人にも代替ボタンで配置を変えられるようにしている。実際のダッシュボードでは端末幅ごとの配置や利用者ごとの設定も考慮する。

## 応用
監視画面や個人用ダッシュボードのUI試作向け。実際の監視データや認証情報は扱わない。

## 切り分け
開発者ツールのNetworkでCDN取得を、Consoleで実行エラーを確認する。HTMLとapp.jsの配置を確認する。組織の通信制限を回避しない。条件を初期値に戻して再度操作する。

## 検証・出典
- https://gridstackjs.com/
- https://github.com/gridstack/gridstack.js
依存URL：https://cdn.jsdelivr.net/npm/gridstack@10.3.1/dist/gridstack-all.js
実行可能な構文検査：node --check app.js。生成時の構成確認のみ。Node構文、実ライブラリ、CDN応答、実ブラウザー、モバイル、Pages、WordPress、依存ライセンスの最終確認は未実施。CDNに通常の通信情報は伝わるが、教材コードは入力を外部送信しない。正式納品前に検査する。
