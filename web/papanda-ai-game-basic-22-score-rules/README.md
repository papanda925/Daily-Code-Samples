# スコアの付け方を考える：同じ宝石でも得点を変える

第22回／全32回。AIに得点表を渡し、ゲームの目標と合うか確かめる。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-22-score-rules/)

## 操作

赤と青を一回ずつ取れば2点です。ボーナスを入れて青を一回取ると7点になります。得点表を変えた瞬間に過去の点数は変わりません。どの宝石を狙いたくなるか、どちらが見つけにくいかという実際の遊びと合わせて考えます。

## 再現用プロンプト

赤い宝石は1点。青い宝石は基本1点、ボーナス設定で5点にする。設定を切り替えてもすでに獲得した点数は変えない。次に取った宝石から新しい得点を加える。再挑戦で得点0、設定は基本へ戻す。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、23項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-22-score-rules/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-red
- ID unique: b-blue
- ID unique: b-bonus
- ID unique: b-reset
- 初期値
- 操作1 red
- 表示1
- 操作2 blue
- 表示2
- 操作3 bonus
- 表示3
- 操作4 blue
- 表示4
- 結果表示 得点 7
- 操作5 red
- 表示5
- 操作6 reset
- 表示6
- viewport
- 外部スクリプトなし
