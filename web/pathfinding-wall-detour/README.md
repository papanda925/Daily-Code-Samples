# 障害物を避ける最短経路を探す｜PathFinding.js

7×5の格子に壁を置き、始点から終点へ進む経路と到達不能の違いを観察する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/pathfinding-wall-detour/ （Pages反映・実ブラウザー未確認）
- [HTML](../../docs/demos/pathfinding-wall-detour/index.html)
- [JavaScript](../../docs/demos/pathfinding-wall-detour/app.js)

## 実行環境
現代的なブラウザー。PathFinding.js 0.4.18 を外部CDNから読み込む。ライブラリの実ロードは未確認。架空データのみ。ログインや位置情報・マイク・カメラは不要。ローカルではHTMLとapp.jsを同じ場所に保存し、必要ならその場所で python3 -m http.server 8000 を起動して http://localhost:8000/ を開く。終了はCtrl+C。

## 操作
壁なし、隙間のある壁、完全な壁の順に変更する。青い経路と歩数の表示を比べる。

## 期待結果
壁なしは6歩、隙間は8歩、完全な壁は経路なし。移動は上下左右だけで、各移動コストを同じとする。

## 仕組み
PF.Gridへ0（通行可）と1（障害物）の行列を渡し、AStarFinderのfindPathで座標列を取得する。毎回新規Gridを生成する。

A*は始点からの費用と終点までの推定費用を組み合わせて候補を探索する。今回の条件は上下左右の1マス移動のみなので、経路長は座標数から1を引いた値となる。壁の有無で迂回が必要になる。始点と終点が同じ連結領域に存在しないと経路は空になる。探索処理はGridのノード状態を更新するため、条件変更ごとに作り直す。現実の交通では距離以外の費用や一方通行、通行規則があるのでこの簡略化をそのまま適用しない。

## 応用
ゲームの移動、架空の倉庫経路などの学習に使える。実業務の安全経路や避難経路の保証には使わない。

## 切り分け
表示が変化しない場合は開発者ツールのNetworkでCDNの取得状況、Consoleでエラー、HTMLとapp.jsの配置を確認する。組織の通信制限を回避しない。入力値や設定を一度初期状態へ戻して比較する。

## 検証・出典
- https://github.com/qiao/PathFinding.js/blob/master/docs/user-guide/getting-started.md
依存URL：https://cdn.jsdelivr.net/npm/pathfinding@0.4.18/+esm
実行可能な構文検査：app.jsをapp.mjsへコピーして node --check app.mjs。生成時に入力ID・コード・説明を確認。Node構文検査、ライブラリ実行、CDN応答、スマートフォン、Pages、WordPressは未検証。外部通信先に通常の接続情報は伝わる。依存ライセンスと正式審査は納品前に確認する。
