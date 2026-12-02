# コードの行番号と折り返しを切り替える｜CodeMirror

コードエディターの見た目を変えても、入力されたソース文字列が変わらないことを確認する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/codemirror-line-wrap/ （Pages到達・実ブラウザー未確認）
- [HTML](../../docs/demos/codemirror-line-wrap/index.html)
- [JavaScript](../../docs/demos/codemirror-line-wrap/app.js)

## 実行環境
現代的なブラウザー。CodeMirror 5.65.16 を外部CDNから取得する。ライブラリ実ロードは未確認。ログインや位置情報・カメラ・マイクは不要。ローカルで試す場合はHTMLとapp.jsを同じフォルダーに保存する。必要ならその場所で python3 -m http.server 8000 --bind 127.0.0.1 を起動し http://127.0.0.1:8000/ を開く。終了はCtrl+C。

## 操作
折り返しをオンにする。次に行番号をオフにする。表示上の行と論理行数を比較し、初期値に戻す。

## 期待結果
表示の折り返しや行番号は変わるが、編集しなければ論理行数2と文字列は変わらない。

## 仕組み
CodeMirror.fromTextAreaでエディターを作り、setOptionでlineWrappingとlineNumbersを切り替え、getValueとlineCountで内容を確認する。

長いコードが画面内で複数行に見えることと、実際に改行文字が挿入されることは異なる。折り返しは表示幅に応じたレイアウト処理であり、ファイルの内容そのものを変えない。この区別はログの確認やエラー行番号の対応にも重要である。教材では初期文字列を保持し、現在の入力と一致するか表示する。利用者が文字を編集した場合には内容が変わるが、その変更は設定切り替えによるものではない。使用するのはCodeMirror 5系のAPIであり、6系は構成方法が異なる。

## 応用
ブラウザー内のコード・設定ファイルエディターの基礎。入力は実行せず、秘密や認証情報を入れない。

## 切り分け
開発者ツールのNetworkでCDN取得を、Consoleで実行エラーを確認する。HTMLとapp.jsの配置を確認する。組織の通信制限を回避しない。条件を初期値に戻して再度操作する。

## 検証・出典
- https://codemirror.net/5/doc/manual.html
依存URL：https://cdn.jsdelivr.net/npm/codemirror@5.65.16/lib/codemirror.js
実行可能な構文検査：node --check app.js。生成時の構成確認のみ。Node構文、実ライブラリ、CDN応答、実ブラウザー、モバイル、Pages、WordPress、依存ライセンスの最終確認は未実施。CDNに通常の通信情報は伝わるが、教材コードは入力を外部送信しない。正式納品前に検査する。
