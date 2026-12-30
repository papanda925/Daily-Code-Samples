# 深夜受付と空欄を、改訂後も同じ入力で試す

`node verify.mjs` をNode.js 24.24.0で実行。架空の受付時刻を、基準版と意図的に壊した候補で比較します。通常18件は両案が通過、固定2件は基準2/2・候補0/2、別の境界7件は7/7・5/7です。最後に `7 assertions passed; no LLM used`。

候補に意図した誤りは、0時から6時前を条件から落とし、空文字列を09:00に補うことです。これは実際の受付ルールや実モデルの動作ではありません。何の送信・集計・受付も行いません。

## ライブデモ

[ライブ教材](https://papanda925.github.io/Daily-Code-Samples/demos/prompt-regression-night-intake/)。二つの修正を独立に切り替え、通常・固定・境界の点数、個別の誤り・採用保留の理由を比較。固定例や境界で不一致があれば採用保留、全一致でも教材上の合格に限ることを明示します。 `node javascript/prompt-regression-night-intake/test-live.mjs` で計算を検査できます。
