# 全角と半角の品番をJavaScriptで探す。同じ候補に見えても商品は分ける

品番を比べ、全角と半角の近い候補を絞る。ただし管理IDが別なら一つにまとめない。

## ブラウザーで試す

[index.html](index.html)。index.html を標準ブラウザーで開き、ABC123を入力。NFCとNFKCを切り替えて検索します。 ライブURLではなく、保存してブラウザーで開ける単体ファイルです。

## 期待結果

NFCはB07だけ。NFKCはA01とB07。空欄を入れたときは入力を促します。

## 仕組みと変更実験

normalize() の結果を検索キーにだけ使い、元の品番とIDを表示します。検索語を全角に変えて候補と原文表示を見比べてください。

## 注意と検証

結果が出ない場合は検索方式と空欄を見直します。似た値でも原本を上書きしません。

Node/V8の模擬DOMで3ケース合格。公開Webページと実ブラウザー操作は未確認。 実データ・認証情報は不要です。

- https://tc39.es/ecma262/multipage/text-processing.html#sec-string.prototype.normalize
- https://www.unicode.org/reports/tr15/
