# SubmitEvent.submitterで下書き／確認を見分ける

## ライブデモ

[GitHub Pagesで試す](https://papanda925.github.io/Daily-Code-Samples/demos/html-submitevent-submitter-choices/)

ローカルでは `index.html` を開き、下書きと内容を確認の見本ボタンを順に押します。判定できないイベントはどちらにも進みません。すべてのsubmitイベントはpreventDefaultで止め、外部通信・保存はしません。

模擬DOM6条件と静的2条件で確認。実ブラウザーでのイベント生成、クリック、Enter、公開URLへの直接到達は未確認です。

