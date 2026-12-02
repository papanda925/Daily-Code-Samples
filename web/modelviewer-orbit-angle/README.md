# 自作3Dモデルの視点を変更する｜model-viewer

外部の3D素材を使わず、自作の四面体の視点を変える。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/modelviewer-orbit-angle/ （Pages・ブラウザー動作未確認）
- [HTML](../../docs/demos/modelviewer-orbit-angle/index.html)
- [JavaScript](../../docs/demos/modelviewer-orbit-angle/app.js)

## 実行環境
現代的なブラウザー。依存版 3.5.0 の外部CDN通信が必要。HTMLとapp.jsを同じフォルダーに置き、必要なら python3 -m http.server 8000 --bind 127.0.0.1 を実行して http://127.0.0.1:8000/ を開く。終了はCtrl+C。個人情報や権限は不要。

## 操作
モデルが読み込まれたら0、90、180度に変更する。ドラッグによる視点変更も試す。

## 期待結果
同じ形状の別の面が見える。視点変更で頂点データは変わらない。

## 仕組み
自作の頂点・三角形インデックスからglTFデータを生成し、model-viewerのsrcとcamera-orbitを設定する。

glTFは3D形状と表示に必要なデータを記述する形式である。頂点座標をバイト列へ変換し、バッファとアクセサーの情報を記述する。今回は三角形4面の四面体に限定している。camera-orbitはモデル自体の座標を編集せず、周囲から見る角度を指定する。第三者のモデルやテクスチャは使わない。モバイルやGPUでの動作は別途検証する。

## 応用
3D製品ビューアーの仕組みの学習。実物の寸法や外観の保証には使わない。

## 検証・切り分け
CDNとConsole、ファイル配置を確認する。通信制限を回避しない。期待結果は設計上の値で実測ではない。構文検査は node --check app.js。生成時の静的確認のみ。公式資料のAPI照合、依存ライセンス・配信版の最終確認、Node構文、実ライブラリ、CDN実ロード、Pages、スマホ、WordPressは最終審査で確認する。

## 出典
- https://modelviewer.dev/docs/index.html
依存URL：https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js
