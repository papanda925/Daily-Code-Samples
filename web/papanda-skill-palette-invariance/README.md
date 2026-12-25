# ゲーム制作スキルで配色変更前後のゲームルールを検査する

## ライブデモ

[ブラウザーで試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-palette-invariance/)

[HTML本体](../../docs/demos/papanda-skill-palette-invariance/index.html) をダウンロードして手元のブラウザーで直接開く方法もあります。

## 操作

開始して月を1回選び、途中でオーロラとミルクティーを切り替えます。得点・手数と次の形が変わらないことを見て、星、月を選びます。比較ボタンは両テーマで同じ入力列を再生します。

## 条件と依存関係

HTML/CSS/JavaScriptのみ。外部ライブラリ、画像、音源、ネットワーク通信、ログイン、広告、セーブ機能なし。ゲーム内の数値・ルールは自作の教材です。PC・スマホ向け標準ボタンを用意しましたが、実ブラウザーや実機での表示・タップ・キーボード・公開URLの到達性は未確認です。環境によって見え方が異なる場合があります。

## 再現できる検査

Node.js 24.24.0、標準ライブラリのみ。リポジトリのルートで次を実行します。

```sh
node web/papanda-skill-palette-invariance/test.cjs
```

同じHTMLのinline JavaScriptをVMと代用DOMで実行：12件すべてPASS。HTMLをPythonのHTMLParserで別途点検し、ID重複なし、標準ボタンに文字ラベル、外部アセットなしを確認。代用DOMはブラウザーの実イベント生成・描画・本物のタッチ入力を再現しません。

- PASS: モデル：同じ入力列の全状態が一致
- PASS: モデル：3手で3点
- PASS: モデル：終了後の余分な入力は無効
- PASS: モデル：再挑戦で初期化
- PASS: モデル：配色変更は現在のゲーム状態を変更しない
- PASS: 配色変更後に得点・進行保持
- PASS: 終了3点
- PASS: 再挑戦0点
- PASS: 比較結果を表示
- PASS: viewport指定あり
- PASS: 外部スクリプトなし
- PASS: 冗長な通信・外部画像なし

実ブラウザーによる自動検査は、検査環境のChromium実行本体が存在しないため起動できませんでした。PC・スマホ実機、公開ページ、Mermaid描画は未確認です。

## 参照

- [Papandaゲーム制作スキル](https://github.com/papanda925/Blog-Ideas/blob/5e9d5d1b21830ab6e818664ad3183883388b8454/.agents/skills/papanda-game/SKILL.md)
- [検収表](https://github.com/papanda925/Blog-Ideas/blob/5e9d5d1b21830ab6e818664ad3183883388b8454/.agents/skills/papanda-game/references/verification.md)
- [WHATWG HTML・activation behavior](https://html.spec.whatwg.org/multipage/interaction.html#activation-behavior)
- [W3C CSS Custom Properties Level 1](https://www.w3.org/TR/css-variables-1/)
