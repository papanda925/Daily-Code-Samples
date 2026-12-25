# スマホでも遊べる画面にする：横幅を変えたときの配置

第25回／全32回。AIに対応画面とボタンの優先順位を伝える。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-25-responsive/)

## 操作

幅240の例では1列、幅480では2列になります。同じボタンが消えずに並び替わることを見ます。これは指定した幅の見取り図であり、実際の端末のピクセルやブラウザー表示を測った結果ではありません。

## 再現用プロンプト

操作部品は左・右・開始・再挑戦の4つを残す。想定横幅360未満なら1列、360以上なら2列で並べる。操作名を省略しない。横幅の比較教材を作り、実機の見え方は別の確認項目とする。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、19項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-25-responsive/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-narrow
- ID unique: b-wide
- ID unique: b-reset
- 初期値
- 操作1 wide
- 表示1
- 結果表示 2列
- 操作2 narrow
- 表示2
- 結果表示 1列
- 操作3 wide
- 表示3
- 操作4 reset
- 表示4
- viewport
- 外部スクリプトなし
