# ゲームの場所を数字で伝える：横と縦の座標

第17回／全32回。主人公と宝石を指定した場所に置けるようになる。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-17-coordinates/)

## 操作

右に移動するとxだけが変わり、下へ進むとyだけが変わります。宝石と同じ3,2になったら『一致』と表示されます。この教材では左上を0とする取り決めを使います。数学のグラフのように上へ行くとyが増える座標もあるため、AIへはどちらか明記します。

## 再現用プロンプト

横4、縦3のマスの左上を(0,0)とする。右へ進むとxが増え、下へ進むとyが増える。主人公は(1,1)、宝石は(3,2)。上下左右ボタンで一マス移動し、座標を表示する。マスの外に出ない。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、24項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-17-coordinates/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-right
- ID unique: b-left
- ID unique: b-up
- ID unique: b-down
- ID unique: b-reset
- 初期値
- 操作1 right
- 表示1
- 操作2 right
- 表示2
- 操作3 right
- 表示3
- 操作4 down
- 表示4
- 結果表示 一致
- 操作5 up
- 表示5
- 操作6 reset
- 表示6
- viewport
- 外部スクリプトなし
