# 途中でやめても続きから遊ぶ：セーブとロードを分ける

第24回／全32回。AIに保存するものと読み込むときの条件を指定する。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-24-save-load/)

## 操作

星を1個取り保存してからもう1個取ると2個になります。ロードで1個へ戻ります。壊れた保存例を読み込むと負の値を受け入れず、点数を維持します。実際にブラウザーを閉じても残す場合はlocalStorageなど別の保存場所と、保存を消す手順を決める必要があります。

## 再現用プロンプト

星の個数をJSON形式の文字列として記録する。今回はページ内の変数に保存し、ブラウザーを閉じると消える教材にする。ロード時に整数で0以上か確認し、不正なら今の点数を維持して失敗を表示する。個人情報や外部通信を入れない。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、25項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-24-save-load/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-plus
- ID unique: b-save
- ID unique: b-load
- ID unique: b-bad
- ID unique: b-reset
- 初期値
- 操作1 plus
- 表示1
- 操作2 save
- 表示2
- 操作3 plus
- 表示3
- 操作4 load
- 表示4
- 結果表示 読み込んだ
- 操作5 bad
- 表示5
- 操作6 load
- 表示6
- 結果表示 保存を読めない
- viewport
- 外部スクリプトなし
