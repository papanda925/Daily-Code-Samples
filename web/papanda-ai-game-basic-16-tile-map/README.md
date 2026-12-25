# ステージをマスで作る：床・壁・ゴールをAIに伝える

第16回／全32回。文章だけで遊べる地図を頼み、通れない場所を確認する。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-16-tile-map/)

## 操作

最初の右移動では壁があるため位置0,0のままです。下に2回、右に2回、上に2回、右に1回でゴールへ進めます。地図の見た目と通れるかという規則を別々に確かめる練習です。到着後も自由に動ける観察教材で、ゲーム終了は第32回で扱います。

## 再現用プロンプト

横4、縦3のマスの地図を作る。左上(0,0)が開始、右上(3,0)がゴール。壁は(1,0)と(1,1)、他は床。上下左右に1マスだけ動ける。壁と外側には進めない。開始からゴールへ進める経路をテストする。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、31項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-16-tile-map/test.cjs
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
- 結果表示 位置 0,0
- 操作2 down
- 表示2
- 操作3 down
- 表示3
- 操作4 right
- 表示4
- 操作5 right
- 表示5
- 操作6 up
- 表示6
- 操作7 up
- 表示7
- 操作8 right
- 表示8
- 結果表示 ゴール
- 操作9 reset
- 表示9
- viewport
- 外部スクリプトなし
