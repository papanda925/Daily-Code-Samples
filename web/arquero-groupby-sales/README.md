# 明細をカテゴリ別に集計する｜Arquero

同じ4件の架空明細を部署別または商品別に集計し、グループ化と合計の関係を確認する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/arquero-groupby-sales/ （Pages到達・実ブラウザー未確認）
- [HTML](../../docs/demos/arquero-groupby-sales/index.html)
- [JavaScript](../../docs/demos/arquero-groupby-sales/app.js)

## 実行環境
現代的なブラウザー。Arquero 5.4.0 を外部CDNから取得する。ライブラリ実ロードは未確認。ログインや位置情報・カメラ・マイクは不要。ローカルで試す場合はHTMLとapp.jsを同じフォルダーに保存する。必要ならその場所で python3 -m http.server 8000 --bind 127.0.0.1 を起動し http://127.0.0.1:8000/ を開く。終了はCtrl+C。

## 操作
部署を選ぶとAとBの合計を表示する。商品へ切り替え、XとYの合計を比較する。

## 期待結果
部署A=300、B=350、商品X=400、Y=250円。どちらも総額650円。

## 仕組み
aq.fromで明細をテーブル化し、groupbyで集計キーを指定する。rollupとaq.op.sumで金額合計を求め、objectsで結果を読み出す。

明細の行と集計後の行は同じ粒度ではない。部署をキーにした場合、同じ部署の複数商品が1行にまとまる。商品をキーにすると異なる部署の明細が同じグループにまとまる。合計金額が同じでも、どの観点で内訳を集計したかによって意味が変わる。全明細を漏れなく集計できているかを確かめるため、集計後の総額も表示する。今回は整数の円のみを使用する。実務でCSVを扱う場合には欠損、数値型、重複、端数処理などの前処理が必要である。既存のJSONata部署集計は固定のJSON抽出であり、この教材では集計キーを切り替えて同じ明細の見方を比較する。

## 応用
表データの集計やダッシュボードの試作。会計処理には元明細・集計条件・端数処理を検証する。

## 切り分け
開発者ツールのNetworkでCDN取得を、Consoleで実行エラーを確認する。HTMLとapp.jsの配置を確認する。組織の通信制限を回避しない。条件を初期値に戻して再度操作する。

## 検証・出典
- https://idl.uw.edu/arquero/api/verbs
- https://github.com/uwdata/arquero
- https://idl.uw.edu/arquero/api/table.html
依存URL：https://cdn.jsdelivr.net/npm/arquero@5.4.0
実行可能な構文検査：node --check app.js。生成時の構成確認のみ。Node構文、実ライブラリ、CDN応答、実ブラウザー、モバイル、Pages、WordPress、依存ライセンスの最終確認は未実施。CDNに通常の通信情報は伝わるが、教材コードは入力を外部送信しない。正式納品前に検査する。
