# 集計中も画面のボタンを操作できるようにする｜Web Workers

この教材では、同じCPU負荷をメインスレッドとDedicated Workerで順に実行し、その間に「加算」ボタンが反応するかを比べます。実際の業務データは読み込まず、1.2秒の人工的な計算ループを使います。

## ライブデモ

[メインスレッドとWorkerの応答を比べる](https://papanda925.github.io/Daily-Code-Samples/demos/worker-responsive-count/#live)

- [実装HTML](../../docs/demos/worker-responsive-count/index.html)
- [共通JavaScript](../../docs/demos/browser-library-labs/daily.js)
- Mermaidの図を描画するため、ページは外部のMermaidライブラリーを取得します。図が表示されなくても、実験ボタンの処理とは独立しています。

## 操作手順

1. デモを開き「実行」を押します。初回は入力欄を使わず、実験用ボタンが表示されます。
2. 「メインで集計」を押した直後に「加算」を押します。計算中は画面のJavaScriptが占有されるため、「加算」の反応と数字の更新が計算終了後まで遅れるはずです。
3. もう一度「実行」を押し、今度は「Workerで集計」を押してから「加算」を押します。「Workerで集計中」と表示されている間も、加算回数が更新されることを確かめます。
4. 「実行」を押し直して何度か試します。集計回数の数値ではなく、加算ボタンが反応するタイミングを比べてください。

このID 55の例では、テキスト入力は使いません。条件を変える実験では、実装の `performance.now()+1200` の値をたとえば `+300` にして短い処理と比べます。ブラウザー上のループはCPUを占有するので、数秒を超える値へむやみに増やさないでください。

## 結果の読み方

- メインスレッドで処理中に押したクリックは、処理が終わるまでイベントとして処理されません。画面の数字も更新されません。
- Worker側の処理中は、ページ側が「加算」ボタンの入力を扱えます。Workerから返る結果は `onmessage` で受け取ります。
- 返される「集計回数」は実行環境の速さや負荷で変わるため、方式の性能値として比較しません。

このサンプルのループはCPU処理による応答差を示すための人工負荷です。実データの集計や実際の集計アルゴリズムのベンチマークではありません。

## 仕組み

ページ側は同じ `work()` 関数を直接呼ぶか、関数のソースを含む `Blob` から `blob:` URLを作ってDedicated Workerを起動します。`postMessage()`で開始を伝え、Workerの `postMessage()` 結果をページ側の `onmessage` で画面へ表示します。WorkerからDOMを直接変更するのではなく、メッセージを受けたページ側が表示を更新します。

Workerへ大きな配列やオブジェクトを送ると、通常は構造化複製のコストがかかります。バイナリの `ArrayBuffer` は転送可能オブジェクトとして所有権を移す選択もあります。タスクが小さい場合は、Workerの起動とメッセージ転送の方が処理より重くなることがあります。

再実行時は前のWorkerを `terminate()` で終了し、`URL.revokeObjectURL()` で一時URLを解放します。ページの `worker-src` CSPが `blob:` を許可していない場合、Workerを起動できないことがあります。

## うまくいかないとき

- 「加算」が初めから応答しない場合は、先に「実行」を押して実験ボタンを表示します。
- Main側の遅れが短く見える場合は、同じ条件を数回試し、押した直後と数字が変わる時点を観察します。環境負荷によって遅れ方は変わります。
- Worker側が開始しない場合は、開発者ツールのConsoleでWorker生成・CSPエラーを確認します。運用サイトで使うなら `worker-src` の許可範囲を管理者と確認します。
- 図だけ出ない場合はネットワークでMermaidの読み込みが失敗していないか確認します。図の失敗とWorker処理は別です。

## 安全性と検証

- サンプルは個人情報や入力データを使わず、結果を画面に表示します。
- メインスレッドのボタン操作が約1.2秒遅れる可能性があります。これは教材用の一時的な負荷です。
- Daily Code共通の図表示には外部通信があります。通信ログの監査はしていません。
- JavaScript構文とHTML構造、Workerの生成コードを静的検査しました。GitHub Pagesのブラウザー表示、実際のタブ上でのボタン反応、CSP設定は未確認です。

## 公式資料

- [HTML Standard: Workers](https://html.spec.whatwg.org/multipage/workers.html)
- [MDN: Web Workers API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API)
- [MDN: Using Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers)
- [MDN: Worker.postMessage()](https://developer.mozilla.org/en-US/docs/Web/API/Worker/postMessage)
- [MDN: URL.createObjectURL()](https://developer.mozilla.org/en-US/docs/Web/API/URL/createObjectURL_static)
- [MDN: URL.revokeObjectURL()](https://developer.mozilla.org/en-US/docs/Web/API/URL/revokeObjectURL_static)
- [MDN: CSP worker-src](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/worker-src)

