# ゲームを簡単に・難しくする：数字を一つだけ変えて比べる

第23回／全32回。AIに難易度を説明するための具体的な条件を決める。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-23-difficulty/)

## 操作

失敗1回と星を取る3回を試します。5手なら成功しますが、3手なら星2つの時点で終了します。難易度の名前ではなく、許される失敗の数が違うことが分かります。これは比較教材の条件で、読者の腕前を評価するものではありません。

## 再現用プロンプト

星3個で成功、1回の行動で1手消費する。やさしい設定は5手、むずかしい設定は3手。星の取り方と必要な個数は同じ。設定変更で開始状態へ戻り、結果を比較する。同じ行動列で一方だけ成功する場合を示す。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、29項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-23-difficulty/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-easy
- ID unique: b-hard
- ID unique: b-take
- ID unique: b-miss
- ID unique: b-reset
- 初期値
- 操作1 miss
- 表示1
- 操作2 take
- 表示2
- 操作3 take
- 表示3
- 操作4 take
- 表示4
- 結果表示 成功
- 操作5 hard
- 表示5
- 操作6 miss
- 表示6
- 操作7 take
- 表示7
- 操作8 take
- 表示8
- 結果表示 終了
- viewport
- 外部スクリプトなし
