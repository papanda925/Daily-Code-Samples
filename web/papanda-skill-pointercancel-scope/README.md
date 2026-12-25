# ゲーム制作スキルでpointercancelの修正範囲を固定する

## ライブデモ

[ブラウザーで試す](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-pointercancel-scope/)

[HTML本体](../../docs/demos/papanda-skill-pointercancel-scope/index.html) をダウンロードして手元のブラウザーで直接開く方法もあります。

## 操作

「中断を模擬再生・検査」で旧版の位置4と修正版の位置2を比べます。下の修正版では開始後に「右へ長押し」をマウス・タップで押し、離すと停止。キーで試すならボタンを選択してSpace、Enterまたは右キーを押して離します。実際のOS中断は未確認、上の再現は決めたイベント列をモデルに渡す模擬試験です。

## 条件と依存関係

HTML/CSS/JavaScriptのみ。外部ライブラリ、画像、音源、ネットワーク通信、ログイン、広告、セーブ機能なし。ゲーム内の数値・ルールは自作の教材です。PC・スマホ向け標準ボタンを用意しましたが、実ブラウザーや実機での表示・タップ・キーボード・公開URLの到達性は未確認です。環境によって見え方が異なる場合があります。

## 再現できる検査

Node.js 24.24.0、標準ライブラリのみ。リポジトリのルートで次を実行します。

```sh
node web/papanda-skill-pointercancel-scope/test.cjs
```

同じHTMLのinline JavaScriptをVMと代用DOMで実行：15件すべてPASS。HTMLをPythonのHTMLParserで別途点検し、ID重複なし、標準ボタンに文字ラベル、外部アセットなしを確認。代用DOMはブラウザーの実イベント生成・描画・本物のタッチ入力を再現しません。

- PASS: モデル：cancel直前の位置は同じ
- PASS: モデル：旧版は中断後に進む
- PASS: モデル：修正版は中断後に停止
- PASS: モデル：他の指の中断は無視
- PASS: モデル：正常な離す操作で停止
- PASS: モデル：再挑戦で初期値
- PASS: 模擬中断前後の表示
- PASS: 実操作配線・押下中に1移動
- PASS: cancelでタイマー削除
- PASS: キーを離すと停止
- PASS: フォーカス喪失でタイマー削除
- PASS: 再挑戦で0
- PASS: viewport指定あり
- PASS: 外部スクリプトなし
- PASS: 冗長な通信・外部画像なし

実ブラウザーによる自動検査は、検査環境のChromium実行本体が存在しないため起動できませんでした。PC・スマホ実機、公開ページ、Mermaid描画は未確認です。

## 参照

- [Papandaゲーム制作スキル](https://github.com/papanda925/Blog-Ideas/blob/5e9d5d1b21830ab6e818664ad3183883388b8454/.agents/skills/papanda-game/SKILL.md)
- [検収表](https://github.com/papanda925/Blog-Ideas/blob/5e9d5d1b21830ab6e818664ad3183883388b8454/.agents/skills/papanda-game/references/verification.md)
- [WHATWG HTML・activation behavior](https://html.spec.whatwg.org/multipage/interaction.html#activation-behavior)
- [W3C Pointer Events Level 3：pointercancel](https://www.w3.org/TR/pointerevents3/#the-pointercancel-event)
