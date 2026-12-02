# 粒子の数を変えて動かす｜PixiJS

画面内を動く粒子を10〜200個に増減し、描画オブジェクトの数と更新処理の関係を観察する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/pixijs-particle-count/ （Pages到達・実ブラウザー未確認）
- [HTML](../../docs/demos/pixijs-particle-count/index.html)
- [JavaScript](../../docs/demos/pixijs-particle-count/app.js)

## 実行環境
現代的なブラウザー。PixiJS 7.4.2 を外部CDNから取得する。ライブラリ実ロードは未確認。ログインや位置情報・カメラ・マイクは不要。ローカルで試す場合はHTMLとapp.jsを同じフォルダーに保存する。必要ならその場所で python3 -m http.server 8000 --bind 127.0.0.1 を起動し http://127.0.0.1:8000/ を開く。終了はCtrl+C。

## 操作
50個から200個に増やす。停止を押して座標更新が止まることを確認し、再開する。

## 期待結果
個数表示は指定値と一致する。粒子は端から反対側へ移り、停止中は位置が変わらない。

## 仕組み
ApplicationのstageにGraphicsを追加し、tickerで各オブジェクトの座標を更新する。個数を変更するときは余分なGraphicsを破棄する。

粒子の描画と位置更新は別の処理である。1個のオブジェクトが1個の粒子を表す。粒子数を増やせば更新対象も増えるが、描画速度が比例して低下するとは限らない。GPU、描画方式、端末、ブラウザーに依存する。今回は50個と200個の見た目を比較する教材であり、性能ベンチマークではない。乱数を使わず添字から初期位置と速度を決めるため、追加と削除の関係を追いやすい。deltaは経過時間に合わせた更新量の調整に使い、長い停止後の急な移動を抑えるため上限を設定する。

## 応用
ゲームや可視化における描画オブジェクト管理の基礎。大量データの性能評価は別途計測する。

## 切り分け
開発者ツールのNetworkでCDN取得を、Consoleで実行エラーを確認する。HTMLとapp.jsの配置を確認する。組織の通信制限を回避しない。条件を初期値に戻して再度操作する。

## 検証・出典
- https://pixijs.download/v7.4.2/docs/PIXI.Graphics.html
依存URL：https://cdn.jsdelivr.net/npm/pixi.js@7.4.2/dist/pixi.min.js
実行可能な構文検査：node --check app.js。生成時の構成確認のみ。Node構文、実ライブラリ、CDN応答、実ブラウザー、モバイル、Pages、WordPress、依存ライセンスの最終確認は未実施。CDNに通常の通信情報は伝わるが、教材コードは入力を外部送信しない。正式納品前に検査する。
