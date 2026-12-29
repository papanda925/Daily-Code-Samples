# 固定ルールと今回の記録を分ける

[体験教材](https://papanda925.github.io/Daily-Code-Samples/demos/fixed-prompt-prefix-lab/)

同じプロンプトのどこが変わったかを見つけ、定型ルールと記録を別々に管理する。

架空の受付記録R01とR02を使います。AIの回答を生成したりAPIに送ったりせず、文字列の先頭から何文字一致するかを比較します。

1. 固定ルールを先に置いた例で、R01とR02の違いを探す。
2. 記録を先に置く例に切り替え、同じルールが後ろにあっても先頭一致が短いことを確かめる。
3. 固定ルールの版を更新する例で、一致は短くなっても必要な変更なら正しいと考える。

固定ルールの先頭一致は文字で比較する練習です。APIの利用量や料金はここでは測れません。自分のテンプレートでも固定欄と記録欄を分け、変更を記録しましょう。

- model.mjs：条件と比較結果を計算し、理由を返す。
- app.mjs：条件変更と判定、リセットを画面に反映。
- `node concepts/fixed-prompt-prefix-lab/test.mjs` と `node concepts/fixed-prompt-prefix-lab/test-ui.mjs` で計算と模擬DOMを検査。

- [OpenAI API：Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching)
- [Claude API：Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
