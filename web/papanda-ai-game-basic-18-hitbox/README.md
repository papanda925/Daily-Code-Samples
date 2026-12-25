# 絵が触れたら本当に当たった？ 当たり判定の箱を表示する

第18回／全32回。見える絵とゲームが判定に使う範囲を区別する。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-18-hitbox/)

## 操作

主人公の位置が50、幅20だと右端70なので敵の左端と接するだけです。幅を35に変えると右端85となり重なります。同じ場所に立ったまま当たりになる違いを確かめてください。これは横方向だけの例で、本格的な2次元の判定は横と縦の両方を調べます。

## 再現用プロンプト

敵の範囲は横70〜100、主人公の左端は0から10ずつ進め、判定の幅は20または35にする。重なりは主人公左端が敵右端より小さく、主人公右端が敵左端より大きい場合。端だけ接する場合は当たりにしない。箱と数値を表示する。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、26項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-18-hitbox/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-right
- ID unique: b-left
- ID unique: b-wide
- ID unique: b-reset
- 初期値
- 操作1 right
- 表示1
- 操作2 right
- 表示2
- 操作3 right
- 表示3
- 操作4 right
- 表示4
- 操作5 right
- 表示5
- 結果表示 当たっていない
- 操作6 wide
- 表示6
- 結果表示 当たり
- 操作7 reset
- 表示7
- viewport
- 外部スクリプトなし
