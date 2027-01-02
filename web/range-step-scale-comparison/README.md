# スライダーの目盛りを比べる

[ライブデモ](https://papanda925.github.io/Daily-Code-Samples/demos/range-step-scale-comparison/)

## 目的
HTML input type=range の min、max、step の違いを、0〜100の二つのスライダーで比較する。1刻みと20刻みではブラウザーが受け付ける値が異なる。

## 操作
1. それぞれのスライダーを動かし、表示値とバーを確認する。
2. 50、53、99のボタンを押して比較する。仕様上の期待値は20刻みの場合50→60、53→60、99→100。
3. 矢印キーで一段ずつ操作する。

index.htmlは単一ファイル、外部通信なし。比較計算11件と模擬DOM操作5件をJavaScriptで実行確認。ネイティブrangeの実ブラウザー表示・キー操作は未確認。

## 根拠
[WHATWG HTML Standard：Range state](https://html.spec.whatwg.org/multipage/input.html#range-state-(type=range))
