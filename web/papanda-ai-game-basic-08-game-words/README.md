# ゲームの言葉を知らなくても大丈夫：画面でHP・得点・当たり判定を覚える

第8回／全32回。ゲームを作るとき、AIに説明できる共通の言葉を増やす。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-08-game-words/)

## 操作

宝石のボタンのあとでHPが3のままなのに得点だけが10増えることを見ます。続けて敵に触れても得点は減りません。HPが0になってから宝石を押した場合は増えないことまで確かめると、終了条件と得点の計算を別々に考えられます。

## 再現用プロンプト

初期HPは3。宝石に触れたら得点を10増やす。敵に触れたらHPを1減らす。HPが0で操作を終了する。再挑戦でHP3、得点0へ戻す。今回はボタンで接触を再現し、当たり判定の実装は次の回に分ける。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、23項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-08-game-words/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-gem
- ID unique: b-hit
- ID unique: b-reset
- 初期値
- 操作1 gem
- 表示1
- 結果表示 得点 10 点
- 操作2 hit
- 表示2
- 操作3 hit
- 表示3
- 操作4 hit
- 表示4
- 結果表示 終了
- 操作5 gem
- 表示5
- 操作6 reset
- 表示6
- viewport
- 外部スクリプトなし
