# HITL：AIにどこまで判断を任せる？

[体験教材](https://papanda925.github.io/Daily-Code-Samples/demos/human-in-the-loop-review-lab/)。固定された架空の12申請で、全自動・全件確認・注意フラグのみの確認を比較します。時間は仮定、根拠確認の正解率は教材内の仮定です。AIの性能測定でも、実際の経費処理でもありません。

`node concepts/human-in-the-loop-review-lab/test.mjs` で計算を確認できます。

## 遊び方

1. 試し方1〜4を順に選ぶ。2. 誤承認・誤否認、時間の仮定、判断理由を見る。3. 3方式の比較表とQ08・Q11の詳細を調べる。4. 自由に選択して最初に戻る。

`model.mjs` は固定データ、確認条件、判断理由と比較計算。`app.mjs` は操作を受け取り、結果と理由を表示する。`index.html` は操作部品・比較表・読み方を提供する。機械的な分類の教材であり、実際のAI・経費審査ではない。

模擬DOMで画面の状態を確認：`node concepts/human-in-the-loop-review-lab/test-ui.mjs`。実ブラウザー表示とは区別する。
