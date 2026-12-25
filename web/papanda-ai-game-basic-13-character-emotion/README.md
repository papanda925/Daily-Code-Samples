# 同じ主人公に喜び・驚き・休憩の表情を作る

第13回／全32回。AIに同じキャラクターを保ったまま表情だけ作らせる。

[公開用デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-13-character-emotion/)

## 操作

四つのボタンを押すと目と口が変わります。帽子とスカーフは常に同じです。小さな表示でも違う気持ちが分かるか、顔の形は別人になっていないかを確認します。表情名も画面に出るので、色の違いだけで判断しなくて済みます。

## 再現用プロンプト

第12回の帽子と黄色いスカーフの灯台パンダを土台にする。顔の外形、耳、帽子、色を固定し、待機・喜び・驚き・休憩で目と口を変える。状態の名前も文字で示す。背景は透明、顔の大きさは同じ。

この依頼文は実際に作った教材の条件を読者向けに整理したもの。別セッションのAI出力比較は未実施。

## 実際に確認した範囲

同一HTML内のJavaScriptをV8上の代用DOMで動かし、19項目合格（ID重複・状態・表示・リンクしない外部スクリプトの確認を含む）。

```sh
node web/papanda-ai-game-basic-13-character-emotion/test.cjs
```

Node.js用の標準ライブラリだけの検査コード。実ブラウザー、スマホ、公開ページの到達、Mermaid描画は未確認。外部通信・ログイン・追加ライブラリなし。自作の架空教材。

- ID unique: area
- ID unique: visual
- ID unique: status
- ID unique: b-happy
- ID unique: b-surprise
- ID unique: b-rest
- ID unique: b-reset
- 初期値
- 操作1 happy
- 表示1
- 操作2 surprise
- 表示2
- 結果表示 驚く
- 操作3 rest
- 表示3
- 操作4 reset
- 表示4
- viewport
- 外部スクリプトなし
