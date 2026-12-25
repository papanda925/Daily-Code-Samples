# AIゲーム制作スキル 基本のキ（第2回／全7回）：まず遊べるゲームを完成させる：開始・操作・結果・再挑戦の一周

[ライブデモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-first-play-loop/)

最小の操作からゲームの一周を理解。HTML/CSS/JavaScriptのみ。外部素材・外部通信なし。

## 検査

```sh
node web/papanda-skill-first-play-loop/test.cjs
```

同一HTMLのJavaScriptをV8上の代用DOMで実行し、17項目を確認（ID重複検査を含む）。
- 開始前
- 開始前の操作不可
- 初期値
- 1灯だけ点灯
- 3灯で終了
- 終了後は増えない
- 再挑戦で状態と表示が戻る
- viewport
- 外部スクリプトなし

実ブラウザー・スマホ実機・公開URLは未確認。Node.js用の再現コードを配置したが、今回の実行環境はV8代用DOM。
