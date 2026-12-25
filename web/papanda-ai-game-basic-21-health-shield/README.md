# 何度も当たり続けてすぐ負けない仕組み：HPと無敵時間

第21回／全32回。ダメージが何回発生するかをAIに正確に指定する。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-21-health-shield/)

## 操作

最初に接触するとHP2、無敵時間2。続けて接触してもHPは減りません。時間を2回進めた後に接触するとHP1です。ゲームで遊ぶときの『触れた』と『ダメージが起きた』を分けて考えてください。

## 再現用プロンプト

初期HP3。敵に触れたとき無敵時間が0ならHPを1減らし、無敵時間2にする。時間の更新で残り1ずつ減る。残りが1以上の接触は無視する。再挑戦でHP3、無敵時間0。ここでは時間を手動で進め、実時間の秒数にはしない。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、25項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-21-health-shield/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-hit
- ID unique: b-tick
- ID unique: b-reset
- 初期値
- 操作1 hit
- 表示1
- 操作2 hit
- 表示2
- 結果表示 HP 2/3
- 操作3 tick
- 表示3
- 操作4 hit
- 表示4
- 操作5 tick
- 表示5
- 操作6 hit
- 表示6
- 結果表示 HP 1/3
- 操作7 reset
- 表示7
- viewport
- 外部スクリプトなし
