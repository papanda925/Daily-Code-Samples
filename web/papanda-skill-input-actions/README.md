# AIゲーム制作スキル 基本のキ（第3回／全7回）：PCでもスマホでも遊べるゲームにする：入力を一つの操作へ変換する

[ライブデモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-input-actions/)

矢印キーと画面ボタンの操作を同じ移動にする。HTML/CSS/JavaScriptのみ。外部素材・外部通信なし。

## 検査

```sh
node web/papanda-skill-input-actions/test.cjs
```

同一HTMLのJavaScriptをV8上の代用DOMで実行し、19項目を確認（ID重複検査を含む）。
- 初期位置
- 対象キーのみ既定動作を抑える
- 右キーで1
- 画面ボタンも1
- 長押しの自動連続入力を除外
- 対象外のキーを横取りしない
- 左キー
- 左端で停止
- 右端で停止
- 初期化
- viewport
- 外部スクリプトなし

実ブラウザー・スマホ実機・公開URLは未確認。Node.js用の再現コードを配置したが、今回の実行環境はV8代用DOM。
