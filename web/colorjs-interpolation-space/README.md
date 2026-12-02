# 同じ2色を異なる色空間で混ぜる｜Color.js

青と黄色を同じ割合で補間しても、計算に使う色空間によって中間色が違うことを確かめる。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/colorjs-interpolation-space/ （Pages反映・実ブラウザー未確認）
- [HTML](../../docs/demos/colorjs-interpolation-space/index.html)
- [JavaScript](../../docs/demos/colorjs-interpolation-space/app.js)

## 実行環境
現代的なブラウザー。Color.js 0.5.2 を外部CDNから読み込む。ライブラリの実ロードは未確認。架空データのみ。ログインや位置情報・マイク・カメラは不要。ローカルではHTMLとapp.jsを同じ場所に保存し、必要ならその場所で python3 -m http.server 8000 を起動して http://localhost:8000/ を開く。終了はCtrl+C。

## 操作
比率0、50、100を順に選び、2つの色見本と表示値を比べる。

## 期待結果
0と100では両方式が同じ端点になる。中間値では異なる色になる場合がある。実画面色はディスプレイに依存する。

## 仕組み
Colorオブジェクトのmixでspaceをsrgbまたはoklabに指定し、結果をsRGBへ変換してCSS背景色へ設定する。

色空間とは色を数値で表す座標系だ。sRGBの成分をそのまま補間する方法と、知覚的な均等性を目指したOKLabで補間する方法では計算の経路が異なる。端点が同じでも中間点が一致する必要はない。今回の出力はブラウザーで扱いやすいsRGBへ変換して表示する。色域外の色の表示には色域への変換が関係し、実際の色は端末や設定にも依存する。見た目の好みと色差の測定は別であり、アクセシビリティの評価には背景とのコントラストも別途確認する。

## 応用
グラデーション、色見本、データ可視化の配色検討に使える。印刷色の保証には用いない。

## 切り分け
表示が変化しない場合は開発者ツールのNetworkでCDNの取得状況、Consoleでエラー、HTMLとapp.jsの配置を確認する。組織の通信制限を回避しない。入力値や設定を一度初期状態へ戻して比較する。

## 検証・出典
- https://colorjs.io/docs/interpolation
- https://github.com/color-js/color.js
- https://colorjs.io/docs/gamut-mapping
依存URL：https://cdn.jsdelivr.net/npm/colorjs.io@0.5.2/dist/color.global.js
実行可能な構文検査：node --check app.js。生成時に入力ID・コード・説明を確認。Node構文検査、ライブラリ実行、CDN応答、スマートフォン、Pages、WordPressは未検証。外部通信先に通常の接続情報は伝わる。依存ライセンスと正式審査は納品前に確認する。
