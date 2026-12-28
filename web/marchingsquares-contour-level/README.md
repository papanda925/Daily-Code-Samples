# 高さのしきい値を変えて等高線を描く｜MarchingSquares.js

人工的な山形の数値グリッドから、指定した高さの等値線を描く。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/marchingsquares-contour-level/ （ライセンス確認まで実行保留。Pages反映未確認）
- [HTML](../../docs/demos/marchingsquares-contour-level/index.html)
- [JavaScript](../../docs/demos/marchingsquares-contour-level/app.js)

## 実行環境
現代的なブラウザー。依存版 1.3.3 の外部CDN通信が必要。HTMLとapp.jsを同じフォルダーに置き、必要なら python3 -m http.server 8000 --bind 127.0.0.1 を実行して http://127.0.0.1:8000/ を開く。終了はCtrl+C。個人情報や権限は不要。

## 操作
しきい値20、50、80へ変更し、線の位置と広がりを比較する。

## 期待結果
高いしきい値では中心付近の線になる。格子値は変わらない。

## 仕組み
人工グリッドを生成し、MarchingSquaresJS.isoLinesへ高さを渡す。戻った座標列をSVGで描く。

等値線は同じ値に相当する位置をつないだ線である。格子の数値そのものが指定値と一致しなくても、隣接する点の間を補間して境界を計算できる。今回は中心が高い人工的な山形データを使用するため、高いしきい値の線は中心に近づく。格子の細かさによって結果が変わるので、実際の測量精度を示す例ではない。依存ライブラリはAGPL-3.0-or-laterであり、公開・組込みに関する適用条件を公開・再配布前に確認が必要です。

## 応用
等高線・ヒートマップの考え方を学ぶ。地形や災害リスクの実測ではない。ライセンスの適用条件は未確認です。組込み・再配布前に確認してください。

## 検証・切り分け
CDNとConsole、ファイル配置を確認する。通信制限を回避しない。期待結果は設計上の値で実測ではない。構文検査は node --check app.js。生成時の静的確認のみ。公式資料のAPI照合、依存ライセンス・配信版の最終確認、Node構文、実ライブラリ、CDN実ロード、Pages、スマホ、WordPressは最終審査で確認する。

## 出典
- https://github.com/RaumZeit/MarchingSquares.js
依存URL：https://cdn.jsdelivr.net/npm/marchingsquares@1.3.3/dist/marchingsquares.min.js
