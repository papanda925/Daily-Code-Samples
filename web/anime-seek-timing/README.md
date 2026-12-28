# 同じ移動の速さの変化を比較する｜anime.js

アニメーションの経過時間と移動距離の関係を比較する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/anime-seek-timing/ （Pages反映・実ブラウザー未確認）
- [HTML](../../docs/demos/anime-seek-timing/index.html)
- [JavaScript](../../docs/demos/anime-seek-timing/app.js)

## 実行環境
現代的なブラウザー。anime.js 3.2.2 を外部CDNから読み込む。ライブラリの実ロードは未確認。ログイン・位置情報・カメラは不要。架空データだけを使用する。ローカル試験ではHTMLとapp.jsを同じ場所に保存し、必要に応じてローカルHTTPサーバーで開く。

## 操作
25%から50%、100%へスライダーを動かす。2個の四角の位置を比較する。

## 期待結果
50%のときlinearは約100px、easeInQuadは約50px。100%では両方200pxになる。

## 仕組み
autoplay:falseで自動再生を止め、seekに経過ミリ秒を渡す。easingが時間の割合を移動の割合へ変換する。

## 応用
進捗表示や画面遷移を設計するとき、見た目の速さと実時間を区別できる。動きを苦手とする人にも配慮する。

## 切り分け
結果が表示されなければ開発者ツールのNetworkでCDN取得を確認し、Consoleのエラーを読む。組織の通信制限を回避しない。HTMLとapp.jsの配置も確認する。

## 検証・出典
公式資料：https://github.com/juliangarnier/anime/tree/v3.2.2
依存URL：https://cdn.jsdelivr.net/npm/animejs@3.2.2/lib/anime.min.js
生成時にHTMLの入力ID・コード・説明を静的に照合。実行可能な検査：node --check app.js。Node検査およびブラウザー実行、CDN応答、モバイル、WordPressは未確認。外部通信先に通常の接続情報は伝わるが、教材コードは入力をアップロードしない。依存ライセンスの適用条件は未確認です。利用・再配布前に確認してください。
