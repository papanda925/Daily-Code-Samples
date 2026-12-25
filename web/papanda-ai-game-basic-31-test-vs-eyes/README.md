# AIのテストは何を保証する？ 正しい点数と美しい画面は別

第31回／全32回。自動検査で確認できる条件と、人による判断を区別する。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-31-test-vs-eyes/)

## 操作

得点を壊す例では期待が1なのに実際は2なので失敗です。題名だけを変えた例では点数が1のままで合格します。これは自動テストが見ている対象が得点だからです。実際に代用DOMで同じ表示の条件を確認しました。

## 再現用プロンプト

星を1回取れば1点という条件を検査する。意図的に2点になる例と、題名だけを変更した例を用意する。得点テストは前者を失敗、後者を成功と判定すること。題名の好みと画面の見やすさは人の確認欄に分ける。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、25項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-31-test-vs-eyes/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-logic
- ID unique: b-title
- ID unique: b-test
- ID unique: b-reset
- 初期値
- 操作1 test
- 表示1
- 結果表示 PASS
- 操作2 logic
- 表示2
- 操作3 test
- 表示3
- 結果表示 FAIL
- 操作4 logic
- 表示4
- 操作5 title
- 表示5
- 操作6 test
- 表示6
- 結果表示 PASS
- viewport
- 外部スクリプトなし
