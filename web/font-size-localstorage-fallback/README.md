# 文字サイズの好みだけ保存する。localStorageが使えない場合も操作は続ける

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/font-size-localstorage-fallback/)

表示の即時変更と保存成功・失敗を区別する。

## 遊び方

1. 大きめを保存。
2. 失敗を再現して標準を選ぶ。
3. 再読み込み、必要ならこの教材の保存だけ消す。

## 教材の焦点

表示カードと保存値カードを分離。失敗時に保存値を断定せず、教材自身のキーのみ削除できる。

[HTML本体](../../docs/demos/font-size-localstorage-fallback/index.html)。HTML単体で動作。この教材の文字サイズ設定だけをlocalStorageに保存、外部送信なし。

## 検査

`node web/font-size-localstorage-fallback/test.cjs` — 18項目合格（実JavaScript、模擬DOM、題材に応じた時計や保存領域）。実ブラウザー・スマホ・Pages公開表示は未確認。
