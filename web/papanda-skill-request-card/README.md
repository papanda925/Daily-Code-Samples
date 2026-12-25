# AIゲーム制作スキル 基本のキ（第1回／全7回）：AIにゲームを作ってもらうには？ スキルと完成条件を使って依頼する

[ライブデモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-request-card/)

条件を決めてから小さなゲームを試す。HTML/CSS/JavaScriptのみ。外部素材・外部通信なし。

## 検査

```sh
node web/papanda-skill-request-card/test.cjs
```

同一HTMLのJavaScriptをV8上の代用DOMで実行し、19項目を確認（ID重複検査を含む）。
- 開始前は無効
- 3個の完成条件
- 1回で1個
- 3個で完成
- 終了後は増えない
- 再挑戦は0個
- 条件を変えると依頼文も変わる
- 条件変更は未開始へ戻る
- 変えた完成条件で終了
- viewport
- 外部スクリプトなし

実ブラウザー・スマホ実機・公開URLは未確認。Node.js用の再現コードを配置したが、今回の実行環境はV8代用DOM。
