# 過去の軌道データで衛星位置を計算する｜Satellite.js

公式READMEの2019年のサンプルTLEを使い、基準時刻から90分間の計算上の位置を確認する。現在位置ではない。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/satellite-historical-orbit/ （Pages・ブラウザー動作未確認）
- [HTML](../../docs/demos/satellite-historical-orbit/index.html)
- [JavaScript](../../docs/demos/satellite-historical-orbit/app.js)

## 実行環境
現代的なブラウザー。依存版 5.0.0 の外部CDN通信が必要。HTMLとapp.jsを同じフォルダーに置き、必要なら python3 -m http.server 8000 --bind 127.0.0.1 を実行して http://127.0.0.1:8000/ を開く。終了はCtrl+C。個人情報や権限は不要。

## 操作
0、30、60、90分に変え、緯度・経度と模式図の位置を比較する。

## 期待結果
経過時刻によって位置が変化する。計算に失敗した場合は座標を表示しない。

## 仕組み
twoline2satrecでTLEを解析し、propagateで位置を求め、gstimeとeciToGeodeticで緯度経度へ変換する。

TLEは衛星軌道の要素を表す2行のデータである。計算した位置は地球中心の慣性座標から、地球の回転を考慮した地理座標へ変換する。古いTLEから現在位置を正確に予測することはできない。教材ではTLEの基準日に近い2019年6月5日12時UTCを使用し、短い範囲だけ変化させる。模式図は正距円筒風の表示で、距離や地形を正確に表さない。

## 応用
座標変換と時刻による軌道計算の学習。実際の追跡、観測計画、安全判断には使用しない。

## 検証・切り分け
CDNとConsole、ファイル配置を確認する。通信制限を回避しない。期待結果は設計上の値で実測ではない。構文検査は node --check app.js。生成時の静的確認のみ。公式資料のAPI照合、依存ライセンス・配信版の最終確認、Node構文、実ライブラリ、CDN実ロード、Pages、スマホ、WordPressは最終審査で確認する。

## 出典
- https://github.com/shashwatak/satellite-js
依存URL：https://cdn.jsdelivr.net/npm/satellite.js@5.0.0/dist/satellite.min.js
