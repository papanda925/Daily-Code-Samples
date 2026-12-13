# fieldset / legend：入力グループと無効化の範囲を比べる

架空の備品予約で、CSSの枠とHTMLの入力グループの違いを、〈休止／再開〉を押して比べます。

## ライブデモ

https://papanda925.github.io/Daily-Code-Samples/demos/fieldset-legend-group/


## まず試す

1. 同梱の [index.html](../../docs/demos/fieldset-legend-group/index.html) をJavaScript有効のブラウザーで開く。外部ライブラリやサーバーは不要です。
2. 最初の見出しの〈休止／再開〉を押す。左右（または上下）の枠が同じように着色されます。
3. 「見た目だけ」では午前・午後を選べるのに対し、「HTMLの入力グループ」では選べなくなることを観察。下の結果ではHTML側だけから `slot=morning` が消え、外側の `map=yes` は残ります。
4. もう一度、同じボタンを押す。最初の `legend` の内側にあるため、無効化中も押せるのが期待結果です。

## ここを見る・1か所変える

- 休止中にHTML側の「会場の案内図も見る」のチェックを外すと、残っていた `map=yes` も候補から消えます。案内図の欄は無効ではなく、チェックなしとして扱われます。
- CSSの `data-paused` は枠の色を付けるだけ。無効化は、HTMLの `fieldset.disabled` の変更で起こります。
- 対象の入力に `disabled` 属性が直接なくても、祖先により無効化されることがあります。教材は `:disabled` で状態を表示し、`FormData` で候補だけ読み取ります。

## 仕事に使うとき

関連する入力の短い見出しを `legend` にし、各項目にラベルを付けます。止めたい欄と残す欄を先に決めます。再開操作は、初めからグループ外に置く方法でも構いません。画面上の無効化を、サーバー側の権限確認の代わりにしません。

## 安全と検証範囲

外部通信・データ保存なし。架空の選択肢のみ。送信はJavaScriptとCSPで阻止しています。Node.js v24.24.0の模擬DOMで、切替時の画面更新・表示・送信阻止を6ケース、静的に要素の位置と外部通信のないことを2項目確認しました。実ブラウザーによる無効化、スマホ、読み上げ、Pages、WordPressは未確認です。

[HTML標準：fieldset](https://html.spec.whatwg.org/multipage/form-elements.html#the-fieldset-element)・[WAI：Grouping Controls](https://www.w3.org/WAI/tutorials/forms/grouping/)。

完成時の配置：`docs/demos/fieldset-legend-group/index.html` と `web/fieldset-legend-group/README.md`。
