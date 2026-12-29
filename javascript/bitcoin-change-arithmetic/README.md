# ビットコインのお釣り：架空数値の確認

Node.jsで `node verify.mjs` を実行します。インストールや接続は不要です。最後に `5/5 synthetic cases passed` と表示されます。お釣り3200・300・なし、仮定の手数料に200不足、仮定を変えてお釣り3000の5例のみ。教材の実行確認はV8。Bitcoinソフトウェアや口座は使いません。

## ブラウザーで試す

[体験教材](https://papanda925.github.io/Daily-Code-Samples/demos/bitcoin-change-arithmetic/)。入力と想定手数料を変え、支払いを固定したまま結果を比較します。予想してから計算し、出力数と検算を確認。実取引は作りません。

- model.mjs: 検算ロジック。app.mjs: 選択・条件・結果の表示。
- `node javascript/bitcoin-change-arithmetic/verify.mjs`（元の5例）と `node javascript/bitcoin-change-arithmetic/test-live.mjs`、`node javascript/bitcoin-change-arithmetic/test-ui.mjs`。
