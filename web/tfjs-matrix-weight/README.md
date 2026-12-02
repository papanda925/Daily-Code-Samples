# 行列と重みの計算を可視化する｜TensorFlow.js

小さな行列と重みを掛け合わせ、入力の重みを変えると出力がどう変わるか学ぶ。既存TensorFlow基盤解説とは異なる計算実験。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/tfjs-matrix-weight/ （Pages・ブラウザー動作未確認）
- [HTML](../../docs/demos/tfjs-matrix-weight/index.html)
- [JavaScript](../../docs/demos/tfjs-matrix-weight/app.js)

## 実行環境
現代的なブラウザー。依存版 4.22.0 の外部CDN通信が必要。HTMLとapp.jsを同じフォルダーに置き、必要なら python3 -m http.server 8000 --bind 127.0.0.1 を実行して http://127.0.0.1:8000/ を開く。終了はCtrl+C。個人情報や権限は不要。

## 操作
重み2、0、5で計算する。出力2個の値を比べる。

## 期待結果
重み2で[5,11]、0で[1,3]、5で[11,23]。学習や推論モデルの精度測定はしない。

## 仕組み
tf.tensor2dで行列を生成し、matMulで積を計算する。tidy内でarraySyncを呼び、不要なテンソルを解放する。

2行2列の行列に2行1列の行列を掛けると2行1列の行列になる。行ごとに1番目の値×1と2番目の値×重みを足す。これは機械学習の計算で使われる基本操作の一つだが、ニューラルネットワークを学習させる例ではない。テンソルは通常のJavaScript配列とは異なる資源を持つ場合があるので、繰り返し計算時には解放を意識する。小さいデータに限定する。

## 応用
AIの線形計算の学習。モデル取得・個人データ・外部AI APIは不要。

## 検証・切り分け
CDNとConsole、ファイル配置を確認する。通信制限を回避しない。期待結果は設計上の値で実測ではない。構文検査は node --check app.js。生成時の静的確認のみ。公式資料のAPI照合、依存ライセンス・配信版の最終確認、Node構文、実ライブラリ、CDN実ロード、Pages、スマホ、WordPressは最終審査で確認する。

## 出典
- https://js.tensorflow.org/api/latest/
依存URL：https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js
