# 信号が変わるまで

## ライブデモ

[ブラウザーで操作する](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-signal-reaction/)


[HTMLソース](../../docs/demos/papanda-signal-reaction/index.html) をローカルブラウザーで開く。依存なし。素材はCSSと文字のみ。公開用HTMLは配置済みです。Pagesの配信・ブラウザー実機は未確認です。

開始→待機→合図→押す→結果→再挑戦。早押しは失格。PCはクリックまたは標準ボタンのキー操作、スマホはタップ。別タブへの移動は中断。

検証：同じJavaScriptを代用DOM・仮時計で実行し9項目確認。キーの繰り返し抑止を追加。実ブラウザー・実機・公開表示は未確認。表示指示から入力処理までの時間であり、画面の物理的な発光からの反応時間ではない。

一次資料：https://w3c.github.io/hr-time/


## 代用環境の検査結果

- PASS: 開始で待機
- PASS: 待機下限1500ms
- PASS: 早押し失格
- PASS: 待機上限4000ms
- PASS: 合図
- PASS: 差280ms
- PASS: 再挑戦
- PASS: 非表示で中断
- PASS: 繰り返しキー抑止
