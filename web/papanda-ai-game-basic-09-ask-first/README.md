# AIに作らせる前に質問してもらう：決めていない条件を見つける

第9回／全32回。分からないことを勝手に決められない依頼を作る。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-09-ask-first/)

## 操作

最初は質問が3つあります。一つずつ決めるボタンを押すと残りの質問が減り、全部そろったときに初めて『作る条件がそろった』と表示されます。ここでは作者が決めた条件をカードで再現しています。AIの実際の回答を取得している画面ではありません。

## 再現用プロンプト

まだコードを書かないで。星を集めるブラウザーゲームについて、ゴール・操作・再挑戦の条件で分からないことを先に質問してください。答えた条件だけを確定版にまとめ、私の確認を受けてから作成してください。決まっていないタイマー、敵、通信は追加しないでください。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、21項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-09-ask-first/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-goal
- ID unique: b-input
- ID unique: b-retry
- ID unique: b-reset
- 初期値
- 操作1 goal
- 表示1
- 操作2 input
- 表示2
- 操作3 retry
- 表示3
- 結果表示 作る条件がそろった
- 操作4 input
- 表示4
- 操作5 reset
- 表示5
- viewport
- 外部スクリプトなし
