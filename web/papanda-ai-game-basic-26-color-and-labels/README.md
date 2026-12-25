# 色が分からなくても遊べるゲーム：文字・形・色を合わせる

第26回／全32回。人によって違う見え方を考慮する指示を作る。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-26-color-and-labels/)

## 操作

成功と失敗を選んで、色なしに切り替えます。色が同じになっても、○と×、成功と失敗を読めます。この比較は色覚のシミュレーターではなく、色を使わない手がかりの有無を確認する教材です。

## 再現用プロンプト

成功は○と『成功』、失敗は×と『失敗』を表示する。色は追加の目印にする。色なしの比較表示でも結果を識別できるようにする。文字と背景の見やすさ、キーボードの選択枠、実際の端末での確認は別に記録する。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、21項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-26-color-and-labels/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-win
- ID unique: b-lose
- ID unique: b-mono
- ID unique: b-reset
- 初期値
- 操作1 win
- 表示1
- 操作2 mono
- 表示2
- 操作3 lose
- 表示3
- 結果表示 失敗 ｜ 色なし
- 操作4 mono
- 表示4
- 操作5 reset
- 表示5
- viewport
- 外部スクリプトなし
