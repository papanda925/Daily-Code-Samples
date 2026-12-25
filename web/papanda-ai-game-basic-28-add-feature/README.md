# AIに新機能を足してもらう：前からある遊びを壊さない

第28回／全32回。機能追加とルール変更を区別し、変更前後を比べる。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-28-add-feature/)

## 操作

最初に演出なしで3回取って、4回目が無効か確認します。再挑戦後に演出ありで同じ操作をします。完成時の光だけ違い、得点は3のままです。自動テストでは状態を比較でき、光の見え方は人が見て判断します。

## 再現用プロンプト

星3個で終了するゲームに、完成時だけ光る見た目の演出を追加する。演出をオン・オフできる。星の個数、終了条件、再挑戦は変えない。両方で同じ星3回を実行して終了時の個数が一致するか調べる。音・通信は追加しない。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、29項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-28-add-feature/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-effect
- ID unique: b-take
- ID unique: b-reset
- 初期値
- 操作1 take
- 表示1
- 操作2 take
- 表示2
- 操作3 take
- 表示3
- 結果表示 完成
- 操作4 take
- 表示4
- 操作5 reset
- 表示5
- 操作6 effect
- 表示6
- 操作7 take
- 表示7
- 操作8 take
- 表示8
- 操作9 take
- 表示9
- 結果表示 完成
- viewport
- 外部スクリプトなし
