# ひと息チャージ｜JavaScriptで押した時刻と離した時刻の差を試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-one-breath-charge/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-one-breath-charge/)

充電するボタンを長押しし、1.0〜1.5秒で離します。押し始めと離した時刻の差を使うので、短い押下も長すぎる押下も失敗です。

操作：長押しボタンまたはフォーカスしたSpaceキー。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

クリックだけでは押した長さが分かりません。pointerdownとpointerup（キーボードはSpaceの押下・解放）を分け、押下開始の時刻を保持します。取消時には押下中の状態を解除します。

0.5秒、1.2秒、2秒を狙って押してみます。表示された充電時間と成功条件を比べます。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://www.w3.org/TR/pointerevents3/
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
