# HTML inert：確認中だけ作業欄の操作を休止する

## ライブデモ

[GitHub Pagesで試す](https://papanda925.github.io/Daily-Code-Samples/demos/html-inert-confirm-task-area/)

`index.html` を開き、試しに数える→確認欄を開く→作業欄を押しても数えられないことを試す→閉じて再び数える、の順で試します。モーダルではなく、inertで一部分だけを止めます。未対応の場合は無理に確認欄を出しません。

模擬DOM6・静的1を確認。実ブラウザーのネイティブクリック抑止・Tab・読み上げ・公開URLは未測定です。外部通信・保存なし。


第2の外側カウンターとモーダル比較を追加。部分休止では外側が操作でき、モーダルは背後全体が休止する想定。実ブラウザーで検証する前に、`node web/html-inert-confirm-task-area/test-live.mjs` でUIスクリプトを模擬DOM検査できます。ネイティブの操作抑止とは区別します。
