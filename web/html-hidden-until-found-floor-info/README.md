# hidden=until-found：閉じた案内をページ内検索で見つける

## ライブデモ

[GitHub Pagesで試す](https://papanda925.github.io/Daily-Code-Samples/demos/html-hidden-until-found-floor-info/)

`index.html` を開き、両方の説明が閉じている状態で、ブラウザーの「ページ内検索」から **すみれ受付** を検索します。対応ブラウザーでは検索で開ける側が表示される想定です。見つからない場合は **説明を開く** を押します。通信や保存は行いません。

模擬DOM9条件・静的1条件で確認しました。実ブラウザーの検索、beforematch発火、公開URLは未確認です。JavaScriptが動かない場合は説明を表示します。


両方を閉じるボタンと状態表示で比較をやり直せます。「検索側も普通のhiddenにする」を選ぶと比較用の設定だけを変えられます。検索語、文章、手動開閉のボタンは同じです。チェックを戻すとuntil-foundへ戻ります。実際のJavaScriptを模擬DOMで検査：`node web/html-hidden-until-found-floor-info/test-live.mjs`。模擬イベントと実際のページ内検索は区別します。
