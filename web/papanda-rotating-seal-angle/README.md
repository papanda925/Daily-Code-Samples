# 回転印章｜JavaScriptで剰余と角度差を試す

## ライブデモ

[https://papanda925.github.io/Daily-Code-Samples/demos/papanda-rotating-seal-angle/](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-rotating-seal-angle/)

回転する印章を見本の90度に近づけて停止。時間に応じて印は時計回りに動き、目標から15度以内で押せたら成功です。

操作：1キー／印を押す。スタート／もう一度で初期化。別タブの時間は除外。

## 教材の焦点

360度を一周として扱うと、角度は剰余で表せます。0度と359度を遠い角度として扱わないために、差を円周上の最短差へ変換します。

0度と90度のときに押し、見本に近い方が成功することを確認します。90度を少し過ぎても15度以内なら許容します。

## 検証

JavaScriptのロジック、代用DOM・代用時計で開始、入力、休止、再挑戦を検査。実ブラウザー、スマホ実機、Pages配信、WordPress表示は未確認。

## 出典

- https://tc39.es/ecma262/#sec-numeric-types-number-remainder
- https://html.spec.whatwg.org/multipage/canvas.html#transformations
- https://www.w3.org/TR/hr-time-3/#dom-performance-now

外部素材・外部ライブラリなし。HTML/CSS/JavaScriptを同じファイルに収録。
