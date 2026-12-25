# 主人公が歩いて見える絵を作る：一コマずつ動かす

第14回／全32回。アニメーションのコマを作り、動く順序を確認する。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-14-walk-frames/)

## 操作

4コマを手で進めると足の角度が−24度、0度、24度、0度と変わり、最後に最初へ戻ります。止まった絵を順番に見て、歩いているように見えるか確かめます。座標の移動とは別の題材です。

## 再現用プロンプト

主人公の顔と帽子を維持し、足だけを左前・中間・右前・中間の4コマへ変える。コマ番号を表示し、次のボタンで一つ進める。最後は1コマ目へ戻す。時間で自動再生する処理はまだ追加しない。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、22項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-14-walk-frames/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-next
- ID unique: b-back
- ID unique: b-reset
- 初期値
- 操作1 next
- 表示1
- 操作2 next
- 表示2
- 操作3 next
- 表示3
- 操作4 next
- 表示4
- 結果表示 コマ 1/4
- 操作5 back
- 表示5
- 操作6 reset
- 表示6
- viewport
- 外部スクリプトなし
