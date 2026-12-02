# 直方体の寸法と体積を比べる｜JSCAD

奥行き2、高さ3の直方体の幅だけを変更し、3D形状の体積を計算する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/jscad-cuboid-volume/ （Pages・ブラウザー動作未確認）
- [HTML](../../docs/demos/jscad-cuboid-volume/index.html)
- [JavaScript](../../docs/demos/jscad-cuboid-volume/app.js)

## 実行環境
現代的なブラウザー。依存版 2.12.6 の外部CDN通信が必要。HTMLとapp.jsを同じフォルダーに置き、必要なら python3 -m http.server 8000 --bind 127.0.0.1 を実行して http://127.0.0.1:8000/ を開く。終了はCtrl+C。個人情報や権限は不要。

## 操作
幅1、4、8へ変更する。模式図と計算結果を比較する。

## 期待結果
体積は6、24、48立方単位。幅を倍にすると体積も倍になる。

## 仕組み
modeling.primitives.cuboidで形状を作り、measurements.measureVolumeで体積を計算する。

3Dモデルは幅・奥行き・高さを持つ形状である。体積は占める空間の量で、表面積とは別の値だ。JSCADでは形状をデータとして構成し、その幾何情報から体積を計算できる。画面の模式図はSVGであり、JSCADモデルを直接レンダリングしているわけではない。幅以外の寸法を固定することで計算結果を手計算で照合できる。単位は任意の同一単位であり、実際の製造公差は考慮しない。

## 応用
CADのパラメトリック形状と数値計算の学習。製造用図面の保証はしない。

## 検証・切り分け
CDNとConsole、ファイル配置を確認する。通信制限を回避しない。期待結果は設計上の値で実測ではない。構文検査は app.jsをapp.mjsへコピーして node --check app.mjs。生成時の静的確認のみ。公式資料のAPI照合、依存ライセンス・配信版の最終確認、Node構文、実ライブラリ、CDN実ロード、Pages、スマホ、WordPressは最終審査で確認する。

## 出典
- https://openjscad.xyz/docs/
依存URL：https://cdn.jsdelivr.net/npm/@jscad/modeling@2.12.6/+esm
