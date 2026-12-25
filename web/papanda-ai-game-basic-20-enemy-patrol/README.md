# ゲームの敵に動きをつける：決まりに従って往復させる

第20回／全32回。AIがプログラムを作ることとゲーム内の敵の動きを区別する。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-20-enemy-patrol/)

## 操作

右端に着いたとき、位置4のまま方向が左へ変わります。次の更新は3になります。敵の動きは決まった規則で、会話を生成するAIが毎回判断しているわけではありません。

## 再現用プロンプト

敵は横5マスの0から開始する。1回の時間更新で1マス進み、位置4で次の方向を左、位置0で次の方向を右へ変更する。プレイヤー追跡やランダム移動は追加しない。位置と次に進む方向を表示する。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、26項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-20-enemy-patrol/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-tick
- ID unique: b-reset
- 初期値
- 操作1 tick
- 表示1
- 操作2 tick
- 表示2
- 操作3 tick
- 表示3
- 操作4 tick
- 表示4
- 結果表示 次は左
- 操作5 tick
- 表示5
- 操作6 tick
- 表示6
- 操作7 tick
- 表示7
- 操作8 tick
- 表示8
- 結果表示 次は右
- viewport
- 外部スクリプトなし
