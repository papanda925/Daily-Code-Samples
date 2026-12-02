# 数式の入力と表示をリアルタイムで比較する｜KaTeX

TeX形式の文字列が数式の分数や平方根になる様子を観察し、入力ミスの検出も試す。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/katex-formula-preview/ （Pages反映・実ブラウザー未確認）
- [HTML](../../docs/demos/katex-formula-preview/index.html)
- [JavaScript](../../docs/demos/katex-formula-preview/app.js)

## 実行環境
現代的なブラウザー。KaTeX 0.18.4 を外部CDNから読み込む。ライブラリの実ロードは未確認。架空データのみ。ログインや位置情報・マイク・カメラは不要。ローカルではHTMLとapp.jsを同じ場所に保存し、必要ならその場所で python3 -m http.server 8000 を起動して http://localhost:8000/ を開く。終了はCtrl+C。

## 操作
初期値の分数を確認し、入力を \sqrt{9} に変える。エラー例を試すを押して不正な入力を確認し、分数に戻すを押す。

## 期待結果
分数は1と2が上下に組版され、平方根は根号付きの9になる。不正な入力ではエラー案内になり、古い数式を残さない。

## 仕組み
katex.renderへ入力文字列とDOM要素を渡す。throwOnErrorを有効、trustをfalseにし、構文エラーを捕捉する。入力長と展開上限を設定する。

TeXの数式記法は演算結果を計算する命令ではなく、数式の見せ方を表す。例えば平方根9と入力しても、KaTeXは結果3を計算するのではなく根号と9を配置する。分数の中括弧が欠けると構造が解釈できない。エラー発生時に前の描画を残すと、入力値と表示が一致しているように見えてしまうため、表示領域をクリアする。HTML文字列を直接挿入する代わりに公式render APIを使う。任意の外部リンク等を許可しないtrust:falseと、入力長・展開上限は安全策の一部であり、公開入力を無制限に処理してよいという意味ではない。

## 応用
技術文書や数学教材の数式入力補助に使える。正解判定・計算は別の仕組みで行う。

## 切り分け
表示が変化しない場合は開発者ツールのNetworkでCDNの取得状況、Consoleでエラー、HTMLとapp.jsの配置を確認する。組織の通信制限を回避しない。入力値や設定を一度初期状態へ戻して比較する。

## 検証・出典
- https://katex.org/docs/browser
- https://katex.org/docs/api
- https://katex.org/docs/options
- https://katex.org/docs/error
依存URL：https://cdn.jsdelivr.net/npm/katex@0.18.4/dist/katex.min.js
実行可能な構文検査：node --check app.js。生成時に入力ID・コード・説明を確認。Node構文検査、ライブラリ実行、CDN応答、スマートフォン、Pages、WordPressは未検証。外部通信先に通常の接続情報は伝わる。依存ライセンスと正式審査は納品前に確認する。
