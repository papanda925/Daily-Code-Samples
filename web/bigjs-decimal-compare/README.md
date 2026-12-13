# Big.jsで小数の和を照合する

架空の材料A・Bの長さを足し、指定の長さと一致するかを比べます。測定誤差や切断の余裕を計算する教材ではありません。

## ライブデモ

https://papanda925.github.io/Daily-Code-Samples/demos/bigjs-decimal-compare/


## まず試す

教材ディレクトリに `index.html`、`app.js`、`vendor/big.js`、`vendor/LICENCE.md` をそろえます。そのフォルダーから手元のブラウザーで開きます。直接ファイルを開いて動かない場合、Python 3があれば次のコマンドで、自分の端末からだけ読めるように配信できます。

```sh
python3 -m http.server --bind 127.0.0.1 8000
```

ブラウザーで `http://127.0.0.1:8000/` を開きます。終わったら端末で Ctrl+C。起動するのはこの教材だけが入ったフォルダーにしてください。ここではローカル配信の実操作は未確認です。

1. ［0.1 + 0.2］を押す。Numberは `0.30000000000000004 m`（不一致）、Big.jsは `0.3 m`（一致）の見込み。
2. ［0.25 + 0.5］を押す。双方が `0.75 m`（一致）の見込み。
3. ［0.1 + 0.18］を押す。Big.jsも照合値 `0.3 m` とは不一致。元へ戻すには最初のボタンを押す。

## ここを見る・1か所変える

- 比べるのは表示値だけでなく「一致／不一致」。一つの入力だけを変え、対比を読む。
- 入力が空、半角小数ではない、指定の桁数を超える場合は「判定なし」。空欄をゼロに変えない。
- Big.js側は `new Big(a).plus(b)`、判定は `.eq(target)`。元の入力文字列を保ち、Number側だけ `Number(a) + Number(b)` を使う。

## 仕事で使うなら

十進小数の元データと表示する桁数を分けます。記録上の値を照合する話と、実物の測定精度・許容範囲を判定する話は別です。割り算や丸め手順は用途ごとに決めます。

## 同梱ファイルとライセンス

Big.js 7.0.1・MIT。2026年12月14日（JST）にnpmのlatest表示と公式タグを確認。実行時にCDN、API、ネットワーク接続を追加するコードはありません（Pagesで初めて開く際はHTMLなどの取得が必要です）。

| 同梱ファイル | 配布元（改変なし） | SHA-256 |
|---|---|---|
| `vendor/big.js` | [MikeMcl/big.js v7.0.1 big.js](https://github.com/MikeMcl/big.js/blob/v7.0.1/big.js) | `4a51c421ffbb25f4bc3bb757c12062eafccc0b193479709c18752f892ea11ef3` |
| `vendor/LICENCE.md` | [MikeMcl/big.js v7.0.1 LICENCE.md](https://github.com/MikeMcl/big.js/blob/v7.0.1/LICENCE.md) | `dc2600400d4a4246897ccf1cc690ec572ffd4e39ce863b4e8224653146113ec4` |

実装はベンダーの配布ファイルをコピーし、MITの著作権・許諾表示を同梱します。自作コードは `app.js` です。

## 検証

Node.js v24.24.0 VMで公式ブラウザー配布ファイルと `app.js` を読み込み、17ケースで確認（計算、入力検証、ライブラリ不在、strict、ローカル依存の静的比較）。Git blob SHAでも原本と同一を確認しました。実際のブラウザー描画、モバイル操作、Pages、WordPressは未確認です。

完成時の配置: `docs/demos/bigjs-decimal-compare/` にHTML・app.js・vendor以下を、`web/bigjs-decimal-compare/README.md` にこの案内を置きます。
