# バグが起きた順番をAIに伝える：同じ操作で再現する

第27回／全32回。不具合を人の感想ではなく再現できる操作にする。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-27-bug-replay/)

## 操作

不具合のある例を選んで再生すると、点数2のままです。修正版で同じ列を再生すると0になります。故意に作った不具合であり、別のAIが偶然失敗したという報告ではありません。操作を記録すると、修正後も何を試すべきか分かります。

## 再現用プロンプト

開始→星を2回取る→再挑戦の順で再現する。期待は得点0、実際の不具合例は2。再挑戦に入ったときの得点初期化だけを直す。得点を増やす処理とゲームの見た目は維持する。同じ操作列で修正前後を確認する。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、23項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-27-bug-replay/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-take
- ID unique: b-retry
- ID unique: b-bug
- ID unique: b-replay
- ID unique: b-reset
- 初期値
- 操作1 replay
- 表示1
- 操作2 bug
- 表示2
- 操作3 replay
- 表示3
- 結果表示 点数 2
- 操作4 bug
- 表示4
- 操作5 replay
- 表示5
- 結果表示 点数 0
- viewport
- 外部スクリプトなし
