# ゲームの背景に奥行きを作る：遠い山と近い床を別々に動かす

第15回／全32回。AIに背景を一枚ではなく部品として作らせる理由を知る。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-15-background-layers/)

## 操作

同じ数だけ進んだとき、遠景と手前の数値を比べます。別の速さでは10対5、同じ速さなら10対10です。どちらが奥行きを感じるか見比べます。値が100に達すると比較用に位置0へ戻り、無限に続く背景の作り方は別の課題です。

## 再現用プロンプト

夜の山と手前の道の2レイヤーをSVGで作る。1回右へ進むと道は10、山は5だけ左へ移動させる。同じ速さの比較ボタンも用意する。動きの量を数字で示す。主人公の移動や得点は変えない。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、21項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-15-background-layers/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-step
- ID unique: b-same
- ID unique: b-reset
- 初期値
- 操作1 step
- 表示1
- 結果表示 遠景 5
- 操作2 step
- 表示2
- 操作3 same
- 表示3
- 結果表示 同じ速さ
- 操作4 step
- 表示4
- 操作5 reset
- 表示5
- viewport
- 外部スクリプトなし
