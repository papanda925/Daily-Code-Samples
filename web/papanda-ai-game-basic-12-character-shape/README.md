# AIにオリジナルの主人公を作ってもらう：形と色を指定する

第12回／全32回。画像の要件を言葉で決め、キャラクターの試作品を比べる。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-12-character-shape/)

## 操作

帽子の形とスカーフの色を一つずつ変えます。小さく表示すると細部が見えにくくなるため、耳や帽子の形が判別できるかを自分の目で見ましょう。AIがここで作成したSVGをそのまま使っています。画像の好みを自動テストで採点した結果ではありません。

## 再現用プロンプト

オリジナルの灯台係パンダを、160×160のSVGで作る。丸い顔、耳、目、帽子、スカーフ。背景は透明。帽子の形とスカーフの色だけを変更できるようにする。実在のキャラクターを模倣しない。小さな表示でも形が分かるか比較する。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、20項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-12-character-shape/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-hat
- ID unique: b-scarf
- ID unique: b-size
- ID unique: b-reset
- 初期値
- 操作1 hat
- 表示1
- 結果表示 帽子 丸
- 操作2 scarf
- 表示2
- 操作3 size
- 表示3
- 結果表示 小さい
- 操作4 reset
- 表示4
- viewport
- 外部スクリプトなし
