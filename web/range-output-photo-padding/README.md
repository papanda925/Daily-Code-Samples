# rangeとoutput：同じ写真の余白を比べる

0〜48 pxの余白を選ぶと、単位付きの数字と調整側の写真枠が変わります。基準は16 pxで固定です。

## ライブデモ

https://papanda925.github.io/Daily-Code-Samples/demos/range-output-photo-padding/


## まず試す

`index.html` を保存し、JavaScriptを有効にしたブラウザーで開きます。外部ライブラリ、外部画像、サーバーは不要。山景色はこの教材用に作った架空のSVGです。

1. 〈余白なし〉を押す。調整側の `output` は `0 px`、写真は枠の内側へ広がる。
2. 〈最大の48 px〉を押す。余白が広がり、同じ写真が小さく表示される。基準側の余白は変わらない。
3. 〈見本の16 px〉で戻す。スライダーをTabで選んで矢印キーでも4 pxずつ試す。狭い画面では基準と調整側を上下に表示。

## ここを見る・1か所変える

- `input type=range` から数を読み、`output.value` に単位付き文字列、写真枠のCSS変数 `--gap` に長さを別々に設定します。`for` 属性だけでは計算や更新は起きません。
- フォーム候補は入力側の `padding=16` など。表示側の `preview_readout` は `output` なので送信項目には入りません。教材は `FormData` を画面上で読むだけです。
- 見た目を比較するのが目的ならスライダー、17 pxなど厳密な値を入力する必要があるなら数値入力欄も用意する方が適しています。

## 注意と確認範囲

外部通信、アップロード、保存、実際のフォーム送信はしません。Node.js v24.24.0の模擬DOMと静的検査で10項目。ネイティブのスライダー操作、アクセシビリティ支援技術、CSS描画、FormDataの標準実装、公開Pages・WordPressは未実測。

出典：[Range state](https://html.spec.whatwg.org/multipage/input.html#range-state-(type=range))・[output](https://html.spec.whatwg.org/multipage/form-elements.html#the-output-element)・[送信項目](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#constructing-the-entry-list)。

正式配置：`docs/demos/range-output-photo-padding/index.html` と `web/range-output-photo-padding/README.md`。
