# ゲーム制作スキルで実機・模擬DOM・静的確認を別の欄に記録する

## ライブデモ

[ブラウザーで試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-verification-matrix/)

[HTML本体](../../docs/demos/papanda-skill-verification-matrix/index.html) をダウンロードして手元のブラウザーで直接開く方法もあります。

## 操作

開始して1番、2番、3番の灯を点け、完成後に再挑戦します。静的・ロジック検査ボタンは別欄に結果を表示します。手動欄は自分が実際に操作した項目だけを記録するもので、作者が実機を確認した証拠にはなりません。

## 条件と依存関係

HTML/CSS/JavaScriptのみ。外部ライブラリ、画像、音源、ネットワーク通信、ログイン、広告、セーブ機能なし。ゲーム内の数値・ルールは自作の教材です。PC・スマホ向け標準ボタンを用意しましたが、実ブラウザーや実機での表示・タップ・キーボード・公開URLの到達性は未確認です。環境によって見え方が異なる場合があります。

## 再現できる検査

Node.js 24.24.0、標準ライブラリのみ。リポジトリのルートで次を実行します。

```sh
node web/papanda-skill-verification-matrix/test.cjs
```

同じHTMLのinline JavaScriptをVMと代用DOMで実行：18件すべてPASS。HTMLをPythonのHTMLParserで別途点検し、ID重複なし、標準ボタンに文字ラベル、外部アセットなしを確認。代用DOMはブラウザーの実イベント生成・描画・本物のタッチ入力を再現しません。

- PASS: モデル：開始前の操作なし
- PASS: モデル：1番だけ点灯
- PASS: モデル：同じ番号を押すと消灯
- PASS: モデル：3灯で終了
- PASS: モデル：終了後は変更なし
- PASS: モデル：再挑戦で全消灯
- PASS: モデル：文書言語の指定
- PASS: モデル：開始・再挑戦が標準ボタン
- PASS: モデル：3つの操作ボタンが存在
- PASS: 同じ灯2回で消灯
- PASS: 3灯で完成表示
- PASS: 再挑戦全消灯
- PASS: 構造3・ルール6を分離
- PASS: 手動欄と自動欄を分離
- PASS: 検収表をクリア
- PASS: viewport指定あり
- PASS: 外部スクリプトなし
- PASS: 冗長な通信・外部画像なし

実ブラウザーによる自動検査は、検査環境のChromium実行本体が存在しないため起動できませんでした。PC・スマホ実機、公開ページ、Mermaid描画は未確認です。

## 参照

- [Papandaゲーム制作スキル](https://github.com/papanda925/Blog-Ideas/blob/5e9d5d1b21830ab6e818664ad3183883388b8454/.agents/skills/papanda-game/SKILL.md)
- [検収表](https://github.com/papanda925/Blog-Ideas/blob/5e9d5d1b21830ab6e818664ad3183883388b8454/.agents/skills/papanda-game/references/verification.md)
- [WHATWG HTML・activation behavior](https://html.spec.whatwg.org/multipage/interaction.html#activation-behavior)
