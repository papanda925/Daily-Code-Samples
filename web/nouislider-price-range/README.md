# 2つのつまみで価格範囲を絞る｜noUiSlider

下限と上限を同じスライダーで選び、架空の商品価格を絞り込む。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/nouislider-price-range/ （Pages反映・実ブラウザー未確認）
- [HTML](../../docs/demos/nouislider-price-range/index.html)
- [JavaScript](../../docs/demos/nouislider-price-range/app.js)

## 実行環境
現代的なブラウザー。noUiSlider 15.8.1 を外部CDNから読み込む。ライブラリの実ロードは未確認。架空データのみ。ログインや位置情報・マイク・カメラは不要。ローカルではHTMLとapp.jsを同じ場所に保存し、必要ならその場所で python3 -m http.server 8000 を起動して http://localhost:8000/ を開く。終了はCtrl+C。

## 操作
下側のつまみを右へ、上側のつまみを左へ動かす。対象商品と件数を確認し、範囲を戻すを押す。

## 期待結果
初期範囲100〜500では4件、範囲200〜400では2件（200、300）。端点を含む。

## 仕組み
noUiSlider.createで2個のハンドルを設定し、updateイベントの値を数値に変換して配列をfilterする。

2つの数値入力が同じ条件を表す場合、片方だけを変更すると下限が上限を超える問題が起こり得る。noUiSliderでは範囲やハンドル間の制約を設定できる。今回はmarginを100とし、少なくとも100円の間隔を残す。絞り込みの条件式は下限以上かつ上限以下であり、境界の価格も含める。表示される件数と一覧は同じフィルター結果から作るため、別々に計算して不一致を起こさない。

## 応用
検索条件や金額・容量の範囲指定に使える。サーバー側検索ではクライアントの条件を再検証する。

## 切り分け
表示が変化しない場合は開発者ツールのNetworkでCDNの取得状況、Consoleでエラー、HTMLとapp.jsの配置を確認する。組織の通信制限を回避しない。入力値や設定を一度初期状態へ戻して比較する。

## 検証・出典
- https://refreshless.com/nouislider/events-callbacks/
依存URL：https://cdn.jsdelivr.net/npm/nouislider@15.8.1/dist/nouislider.min.js
実行可能な構文検査：node --check app.js。生成時に入力ID・コード・説明を確認。Node構文検査、ライブラリ実行、CDN応答、スマートフォン、Pages、WordPressは未検証。外部通信先に通常の接続情報は伝わる。依存ライセンスと正式審査は納品前に確認する。
