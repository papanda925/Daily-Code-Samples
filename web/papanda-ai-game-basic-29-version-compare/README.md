# AIの修正を取り消せるようにする：元の版と新しい版を比べる

第29回／全32回。ファイルを上書きし続けず、変更前の版を残す。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-29-version-compare/)

## 操作

目標を2個へ変えた後、保存版は3個のままです。戻す操作で現在も3個になります。新しい2個を保存すれば保存版も2個になります。この教材は一つの数字で版の考え方を示すもので、Gitの実行結果ではありません。実際は変更前のファイルを別名で残したり、Gitで変更を記録したりできます。

## 再現用プロンプト

変更前のゲームを別の版として保存する。今回は練習用に完成条件3を保存版、現在の条件2を作業版とする。両方を比較し、戻す操作では保存版の値だけを復元する。本物のGitの履歴や他のファイルは変更しない。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、22項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-29-version-compare/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-modify
- ID unique: b-save
- ID unique: b-restore
- ID unique: b-reset
- 初期値
- 操作1 modify
- 表示1
- 結果表示 保存版 3個
- 操作2 restore
- 表示2
- 結果表示 現在 3個
- 操作3 modify
- 表示3
- 操作4 save
- 表示4
- 操作5 reset
- 表示5
- viewport
- 外部スクリプトなし
