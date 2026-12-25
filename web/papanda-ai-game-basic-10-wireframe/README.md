# 絵が描けなくてもAIに画面を伝える：ゲーム画面の見取り図

第10回／全32回。操作する場所と見る場所を区別した紙の設計図を作る。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-10-wireframe/)

## 操作

縦長と横長を切り替え、点数・遊ぶ場所・ボタンを探します。『ボタンを隠す例』では操作する場所がなくなります。見取り図なら絵を作る前に、それが困る理由を説明できます。実スマホの見え方を再現したものではなく、幅の異なる箱の比較教材です。

## 再現用プロンプト

縦長スマホ画面を先に設計する。上にHPと得点、中央に遊ぶ場所、下に左右と開始のボタンを置く。大切な操作は見える場所に置き、点数をゲームに重ねて隠さない。デザインを作る前に、箱だけの画面案を提示してください。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、19項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-10-wireframe/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-phone
- ID unique: b-wide
- ID unique: b-bad
- ID unique: b-reset
- 初期値
- 操作1 wide
- 表示1
- 操作2 bad
- 表示2
- 結果表示 操作が見えない例
- 操作3 phone
- 表示3
- 操作4 reset
- 表示4
- viewport
- 外部スクリプトなし
