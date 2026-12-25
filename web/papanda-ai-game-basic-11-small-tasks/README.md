# AIに全部一度に頼まない：作る順番と小さな完成を決める

第11回／全32回。次に何を任せるかを、人もAIも分かるようにする。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-11-small-tasks/)

## 操作

先に『見た目を完成』を押すと、前の仕事が残っていると表示されます。ルール、操作、見た目の順なら完了が3/3になります。順番を決めるのは、遅くするためではなく、直す場所を見つけやすくするためです。

## 再現用プロンプト

一つのゲームを3段階に分ける。第1段階は基本ルール、第2段階はボタンと画面への反映、第3段階は装飾。各段階で実際に確認できる結果と保存するファイルを示す。前の段階ができていなければ、先に原因を直して、次の段階へ進まない。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、22項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-11-small-tasks/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-rule
- ID unique: b-play
- ID unique: b-art
- ID unique: b-reset
- 初期値
- 操作1 art
- 表示1
- 結果表示 まだ前の仕事
- 操作2 rule
- 表示2
- 操作3 play
- 表示3
- 操作4 art
- 表示4
- 結果表示 完了 3/3
- 操作5 reset
- 表示5
- viewport
- 外部スクリプトなし
