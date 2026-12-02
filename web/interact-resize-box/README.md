# 四角のサイズをドラッグで変更する｜Interact.js

矩形の右端・下端をドラッグして寸法を変更し、表示のピクセル数を確かめる。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/interact-resize-box/ （Pages・ブラウザー動作未確認）
- [HTML](../../docs/demos/interact-resize-box/index.html)
- [JavaScript](../../docs/demos/interact-resize-box/app.js)

## 実行環境
現代的なブラウザー。依存版 1.10.27 の外部CDN通信が必要。HTMLとapp.jsを同じフォルダーに置き、必要なら python3 -m http.server 8000 --bind 127.0.0.1 を実行して http://127.0.0.1:8000/ を開く。終了はCtrl+C。個人情報や権限は不要。

## 操作
右端を横へ、下端を縦へ動かす。表示された幅と高さを比較し、戻すを押す。

## 期待結果
幅70〜260、高さ60〜180pxに制限され、初期値130×90へ戻る。

## 仕組み
interactのresizableで対象の辺を指定し、moveイベントのrectから寸法を得る。restrictSizeで範囲を設定する。

CSSのbox-sizing:border-boxを設定すると幅と高さに枠線も含まれる。数値を取得した矩形とCSSで表示する矩形の意味を揃える。ドラッグの移動量を自分で加算する方法とは異なり、リサイズイベントのrectを用いる。画面幅やタッチ操作に応じた代替UIは業務導入時に追加する。固定の最小・最大寸法は教材の設計条件であり、ライブラリの上限ではない。

## 応用
図形編集やレイアウトツールで寸法変更の仕組みを理解する。

## 検証・切り分け
CDNとConsole、ファイル配置を確認する。通信制限を回避しない。期待結果は設計上の値で実測ではない。構文検査は node --check app.js。生成時の静的確認のみ。公式資料のAPI照合、依存ライセンス・配信版の最終確認、Node構文、実ライブラリ、CDN実ロード、Pages、スマホ、WordPressは最終審査で確認する。

## 出典
- https://interactjs.io/docs/resizable/
依存URL：https://cdn.jsdelivr.net/npm/interactjs@1.10.27/dist/interact.min.js
