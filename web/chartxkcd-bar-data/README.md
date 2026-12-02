# 手描き風グラフで値の違いを比較する｜Chart.xkcd

同じカテゴリの架空の件数を手描き風の棒グラフで比較し、図の表現と元データを区別する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/chartxkcd-bar-data/ （Pages到達・実ブラウザー未確認）
- [HTML](../../docs/demos/chartxkcd-bar-data/index.html)
- [JavaScript](../../docs/demos/chartxkcd-bar-data/app.js)

## 実行環境
現代的なブラウザー。Chart.xkcd 1.1.16 を外部CDNから取得する。ライブラリ実ロードは未確認。ログインや位置情報・カメラ・マイクは不要。ローカルで試す場合はHTMLとapp.jsを同じフォルダーに保存する。必要ならその場所で python3 -m http.server 8000 --bind 127.0.0.1 を起動し http://127.0.0.1:8000/ を開く。終了はCtrl+C。

## 操作
基準と変更後を切り替え、棒の長さと数値一覧を見比べる。

## 期待結果
基準は12・20・8件、変更後は12・10・18件。Aは変化せずBとCが変化する。

## 仕組み
chartXkcd.Barにlabelsとdatasetsを渡し、データ変更時は新しいSVGを作って描画する。数値一覧はtextContentで更新する。

手描き風の線は表示上の装飾であり、数値をランダムに変えるものではない。グラフだけで比較すると、目盛りの違いや自動スケーリングに影響されることがある。教材では数値一覧を併記するため、Aが不変であることやBとCの増減を文字でも確認できる。2つの図を同時に表示しないので、棒の絶対的な長さよりも元の件数を基準にする。正式な報告資料では軸の単位、基準、測定期間、データの出典を明示する必要がある。

## 応用
読みやすい説明用グラフの試作。重要な統計や精密な比較では数値・軸・元資料も提示する。

## 切り分け
開発者ツールのNetworkでCDN取得を、Consoleで実行エラーを確認する。HTMLとapp.jsの配置を確認する。組織の通信制限を回避しない。条件を初期値に戻して再度操作する。

## 検証・出典
- https://timqian.com/chart.xkcd/
依存URL：https://cdn.jsdelivr.net/npm/chart.xkcd@1.1.16/dist/chart.xkcd.min.js
実行可能な構文検査：node --check app.js。生成時の構成確認のみ。Node構文、実ライブラリ、CDN応答、実ブラウザー、モバイル、Pages、WordPress、依存ライセンスの最終確認は未実施。CDNに通常の通信情報は伝わるが、教材コードは入力を外部送信しない。正式納品前に検査する。
