# inputmodeと受付番号の形式を別に確認する

## ライブデモ

[GitHub Pagesで試す](https://papanda925.github.io/Daily-Code-Samples/demos/html-inputmode-reception-number/)

[教材HTML](../../docs/demos/html-inputmode-reception-number/index.html) を開き、スマホなら二つの欄を押してキーボード候補を比べます。例ボタンで同じ架空値を両欄に入れて形式を確認します。半角数字6桁のみOKで、先頭ゼロを保持します。通信・保存なし。

形式7件、模擬DOM5件、静的1件を確認。スマホのキーボード、貼り付け、実ブラウザー・Pages表示は未検証です。


## コードの読み方

- AとBは同じ `type="text"`。Bだけに `inputmode="numeric"` を指定します。
- `classify` は空欄、半角数字6桁、それ以外を判定します。`Number()` に変換しないため先頭の0が残ります。
- `verify` は両方の結果を文字と色で表示します。入力が変わったら未確認に戻します。
- 実際に予約があるかどうかは、この教材では調べません。
