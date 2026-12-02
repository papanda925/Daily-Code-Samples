# アニメーションのフレームを手動で動かす｜Lottie

自作のアニメーションデータを使い、時間軸上のフレームを手動で移動して位置の変化を確認する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/lottie-frame-seek/ （Pages到達・実ブラウザー未確認）
- [HTML](../../docs/demos/lottie-frame-seek/index.html)
- [JavaScript](../../docs/demos/lottie-frame-seek/app.js)

## 実行環境
現代的なブラウザー。Lottie 5.12.2 を外部CDNから取得する。ライブラリ実ロードは未確認。ログインや位置情報・カメラ・マイクは不要。ローカルで試す場合はHTMLとapp.jsを同じフォルダーに保存する。必要ならその場所で python3 -m http.server 8000 --bind 127.0.0.1 を起動し http://127.0.0.1:8000/ を開く。終了はCtrl+C。

## 操作
0、30、60フレームへ移動し、青い円の位置を比べる。先頭へを押して初期位置へ戻す。

## 期待結果
0では左、30では中間付近、60では右へ移動する。自動再生は行わない。

## 仕組み
loadAnimationにanimationDataを渡し、autoplay:falseで読み込む。goToAndStop(frame,true)で指定フレームに移動する。

Lottieは図形や変形などのアニメーション情報をJSONで表現し、ブラウザーで再生できる。この例は既存の配布アニメーションや画像を使わず、自作の円と位置のキーフレームだけを用意する。フレーム番号は動画の各画像そのものではなく、アニメーション上の時点を表す。フレームレート30なら30フレームは1秒に相当する。自動再生を止めているため、フレームを逆方向に移動することも可能である。イラストの形や位置をデータとして管理することで、描画エンジンの操作とアニメーション素材を区別できる。

## 応用
画面遷移や動くアイコンの検討向け。素材のライセンス、動きを抑える設定、代替表示にも配慮する。

## 切り分け
開発者ツールのNetworkでCDN取得を、Consoleで実行エラーを確認する。HTMLとapp.jsの配置を確認する。組織の通信制限を回避しない。条件を初期値に戻して再度操作する。

## 検証・出典
- https://github.com/airbnb/lottie-web/wiki/Usage
- https://github.com/airbnb/lottie-web/wiki/loadAnimation-options
- https://lottie.github.io/lottie-spec/latest/specs/shapes/
依存URL：https://cdn.jsdelivr.net/npm/lottie-web@5.12.2/build/player/lottie.min.js
実行可能な構文検査：node --check app.js。生成時の構成確認のみ。Node構文、実ライブラリ、CDN応答、実ブラウザー、モバイル、Pages、WordPress、依存ライセンスの最終確認は未実施。CDNに通常の通信情報は伝わるが、教材コードは入力を外部送信しない。正式納品前に検査する。
