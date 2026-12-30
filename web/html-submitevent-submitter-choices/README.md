# SubmitEvent.submitterで下書き／確認を見分ける

## ライブデモ

[GitHub Pagesで試す](https://papanda925.github.io/Daily-Code-Samples/demos/html-submitevent-submitter-choices/)

ローカルでは `index.html` を開き、下書きと内容を確認の見本ボタンを順に押します。判定できないイベントはどちらにも進みません。すべてのsubmitイベントはpreventDefaultで止め、外部通信・保存はしません。

「ボタンの文書順を入れ替える」を押すと見た目だけでなくDOMの順番も変わります。入力欄のEnterで既定ボタンが使われる場合に、結果の違いを観察できます。直接ボタンを選んだ場合は順番を変えても同じ要素を識別します。実ブラウザーでのイベント生成、クリック、Enter、公開URLへの直接到達は未確認です。


## 起点のないイベント

「起点なしのイベントを試す」は、`SubmitEvent` を生成して明示的に `submitter: null` を渡す見本です。フォームの実送信やEnter操作の代わりではありません。結果の文字・色・イベント回数を確認できます。
