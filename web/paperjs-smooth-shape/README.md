# 折れ線を滑らかな曲線に変える｜Paper.js

同じ4個の点から折れ線と滑らかな曲線を描き、頂点と曲線の関係を比べる。既存SVGベジェ曲線教材とは異なり自動スムージングを扱う。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/paperjs-smooth-shape/ （Pages反映・実ブラウザー未確認）
- [HTML](../../docs/demos/paperjs-smooth-shape/index.html)
- [JavaScript](../../docs/demos/paperjs-smooth-shape/app.js)

## 実行環境
現代的なブラウザー。Paper.js 0.12.18 を外部CDNから読み込む。ライブラリの実ロードは未確認。架空データのみ。ログインや位置情報・マイク・カメラは不要。ローカルではHTMLとapp.jsを同じ場所に保存し、必要ならその場所で python3 -m http.server 8000 を起動して http://localhost:8000/ を開く。終了はCtrl+C。

## 操作
チェックを外して折れ線を観察し、チェックを入れて曲線に戻す。点の位置が変わらず曲がり方だけが変わることを見る。

## 期待結果
チェックなしでは直線のつながり、ありでは滑らかな曲線になる。4点の位置は固定する。

## 仕組み
paper.setupでCanvasを初期化し、PathにPointを加え、smooth()で曲線のハンドルを計算する。描画をやり直す際は古いPathを除去する。

曲線の見た目と、曲線が通る点は別の概念だ。各点が持つハンドルは進入・退出方向を表現する。滑らかにする処理では頂点を増やす代わりにハンドルを計算できる。補間された曲線は点間の直線とは違う経路を通るため、正確な測量や位置の保証にそのまま使わない。比較のため4点、線幅、色を固定している。点の入力を編集可能にする場合は順序と座標の検証も必要になる。

## 応用
自由曲線の編集や概略図の見た目調整に使える。正確な幾何形状の保持が必要なら別途誤差を検証する。

## 切り分け
表示が変化しない場合は開発者ツールのNetworkでCDNの取得状況、Consoleでエラー、HTMLとapp.jsの配置を確認する。組織の通信制限を回避しない。入力値や設定を一度初期状態へ戻して比較する。

## 検証・出典
- https://paperjs.org/reference/path/
依存URL：https://cdn.jsdelivr.net/npm/paper@0.12.18/dist/paper-full.min.js
実行可能な構文検査：node --check app.js。生成時に入力ID・コード・説明を確認。Node構文検査、ライブラリ実行、CDN応答、スマートフォン、Pages、WordPressは未検証。外部通信先に通常の接続情報は伝わる。依存ライセンスと正式審査は納品前に確認する。
