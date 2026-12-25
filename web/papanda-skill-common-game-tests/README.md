# 制作スキルでゲーム2案の共通テストを揃える

## ライブデモ

[ブラウザーで試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-common-game-tests/)

[HTML本体](../../docs/demos/papanda-skill-common-game-tests/index.html) をダウンロードして手元のブラウザーで直接開く方法もあります。

## 操作

星集めで「開始」→星を3回→クリア→再挑戦。航路合わせで「開始」→月、星、月→クリア。間違う記号を選べば得点だけが変わります。検査ボタンは二つのゲームの開始前、開始、入力、終了、終了後、再挑戦を共通条件で比較します。

## 条件と依存関係

HTML/CSS/JavaScriptのみ。外部ライブラリ、画像、音源、ネットワーク通信、ログイン、広告、セーブ機能なし。ゲーム内の数値・ルールは自作の教材です。PC・スマホ向け標準ボタンを用意しましたが、実ブラウザーや実機での表示・タップ・キーボード・公開URLの到達性は未確認です。環境によって見え方が異なる場合があります。

## 再現できる検査

Node.js 24.24.0、標準ライブラリのみ。リポジトリのルートで次を実行します。

```sh
node web/papanda-skill-common-game-tests/test.cjs
```

同じHTMLのinline JavaScriptをVMと代用DOMで実行：21件すべてPASS。HTMLをPythonのHTMLParserで別途点検し、ID重複なし、標準ボタンに文字ラベル、外部アセットなしを確認。代用DOMはブラウザーの実イベント生成・描画・本物のタッチ入力を再現しません。

- PASS: モデル：星集め：開始前の入力は無効
- PASS: モデル：星集め：開始で0点・0手
- PASS: モデル：星集め：規定外入力を無視
- PASS: モデル：星集め：3手で3点・終了
- PASS: モデル：星集め：終了後の入力は無効
- PASS: モデル：星集め：再挑戦で初期化
- PASS: モデル：航路合わせ：開始前の入力は無効
- PASS: モデル：航路合わせ：開始で0点・0手
- PASS: モデル：航路合わせ：規定外入力を無視
- PASS: モデル：航路合わせ：3手で3点・終了
- PASS: モデル：航路合わせ：終了後の入力は無効
- PASS: モデル：航路合わせ：再挑戦で初期化
- PASS: star：click配線・終了表示
- PASS: star：再挑戦表示
- PASS: route：click配線・終了表示
- PASS: route：再挑戦表示
- PASS: 航路・誤答0点かつ1手
- PASS: テストボタン出力12件
- PASS: viewport指定あり
- PASS: 外部スクリプトなし
- PASS: 冗長な通信・外部画像なし

実ブラウザーによる自動検査は、検査環境のChromium実行本体が存在しないため起動できませんでした。PC・スマホ実機、公開ページ、Mermaid描画は未確認です。

## 参照

- [Papandaゲーム制作スキル](https://github.com/papanda925/Blog-Ideas/blob/5e9d5d1b21830ab6e818664ad3183883388b8454/.agents/skills/papanda-game/SKILL.md)
- [検収表](https://github.com/papanda925/Blog-Ideas/blob/5e9d5d1b21830ab6e818664ad3183883388b8454/.agents/skills/papanda-game/references/verification.md)
- [WHATWG HTML・activation behavior](https://html.spec.whatwg.org/multipage/interaction.html#activation-behavior)
