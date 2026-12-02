# 地形の細かさをノイズで変える｜simplex-noise

ノイズを高さとして扱い、地形の変化の細かさをスライダーで調整する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/simplex-terrain-frequency/ （Pages反映・実ブラウザー未確認）
- [HTML](../../docs/demos/simplex-terrain-frequency/index.html)
- [JavaScript](../../docs/demos/simplex-terrain-frequency/app.js)

## 実行環境
現代的なブラウザー。simplex-noise 4.0.3 を外部CDNから読み込む。ライブラリの実ロードは未確認。架空データのみ。ログインや位置情報・マイク・カメラは不要。ローカルではHTMLとapp.jsを同じ場所に保存し、必要ならその場所で python3 -m http.server 8000 を起動して http://localhost:8000/ を開く。終了はCtrl+C。

## 操作
値1、3、10を比べる。色の境界の数や地形模様がどのように変化するか見る。

## 期待結果
値を大きくすると狭い範囲でノイズ入力が大きく変化し、模様が細かくなる。現実の標高ではない。

## 仕組み
createNoise2Dへ固定初期値の疑似乱数生成器を渡し、各座標のnoise値を3色へ分類してCanvasを描画する。

各画素を独立の乱数で塗ると細かな砂嵐状の画像になる。連続的に変化するノイズを座標から計算すると、近くの点が関連した模様を作れる。この教材では同じノイズ関数を使い、入力座標を拡大する倍率だけを変える。色の分類は便宜的な高さの区分であり、地球の海面や植生を正確に表現していない。乱数の種は固定しているため、同じ版で同じ入力を与える比較がしやすい。疑似乱数は暗号用途ではない。

## 応用
ゲームの背景、模様、生成アートの基礎。実際の地理データや災害予測ではない。

## 切り分け
表示が変化しない場合は開発者ツールのNetworkでCDNの取得状況、Consoleでエラー、HTMLとapp.jsの配置を確認する。組織の通信制限を回避しない。入力値や設定を一度初期状態へ戻して比較する。

## 検証・出典
- https://github.com/jwagner/simplex-noise.js
依存URL：https://cdn.jsdelivr.net/npm/simplex-noise@4.0.3/dist/esm/simplex-noise.js
実行可能な構文検査：app.jsをapp.mjsへコピーして node --check app.mjs。生成時に入力ID・コード・説明を確認。Node構文検査、ライブラリ実行、CDN応答、スマートフォン、Pages、WordPressは未検証。外部通信先に通常の接続情報は伝わる。依存ライセンスと正式審査は納品前に確認する。
