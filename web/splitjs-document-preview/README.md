# Split.jsで架空の書類2枚を比べる

旧版Aと新版Bの境界を動かすと、表示する幅だけが変わります。書類の文章は変わりません。

## ライブデモ

https://papanda925.github.io/Daily-Code-Samples/demos/splitjs-document-preview/


## まず試す

HTML・app.js・vendor以下を同じ構成で保存し、HTMLを開きます。直接開けない環境では教材だけを置いたフォルダーで `python3 -m http.server --bind 127.0.0.1 8000` を実行し、`http://127.0.0.1:8000/` へアクセスします。終了はCtrl+C。ここでの配信手順の実操作は未確認です。

1. 比較欄の境界を左へ動かす。新版を広げても受付が9:30のままかを見る。
2. 〈旧版を広く〉で60%／40%へ変える。キーボードならTabで移動し、EnterかSpaceで選ぶ。
3. 〈上下で読む〉を押すか、比較欄を520 CSSピクセル未満にする。上下表示でも二枚が読めます。左右に戻せば直近の比率を復元します。

## ここを見る／1か所変える

- Split.jsが幅を設定し、Flexboxで並べる。幅ボタンは `setSizes`、比率表示は `getSizes`、上下表示へ戻すときは `destroy`。
- `minSize` は左右168px、仕切りは32px。文字領域の実幅と、表示する配分の割合は別。
- 仕事の手順書を比べるときは、対応する見出しを共通にする。内容差分の抽出・実ファイルの読み込みは行わない。

## 配布版と許諾

Split.js（npm: split.js 1.6.5）、MIT。[開発元package.json](https://github.com/nathancahill/split/blob/48759432a50510e2ed762109d5a8d12a3aac9e63/packages/splitjs/package.json)・[公式README](https://github.com/nathancahill/split/blob/48759432a50510e2ed762109d5a8d12a3aac9e63/packages/splitjs/README.md)を確認。[cdnjsのnpm自動取込設定](https://github.com/cdnjs/packages/blob/master/packages/s/split.js.json)と、固定ミラーの版・ファイルを照合しました。npm tarball本体への直接アクセスは確認できず、同tarballとのバイト照合は未実施です。

| コピーしたファイル（改変なし） | 出典 | SHA-256 |
|---|---|---|
| vendor/split.min.js | [cdnjs npm配布ミラー](https://github.com/cdnjs/cdnjs/blob/43079fba877a38c51a977bf5bf059b4ed8502da9/ajax/libs/split.js/1.6.5/split.min.js) | `c32bd277fed98cd8a04033d4eef37201d9b50886189b4bb4d099d133feaf16dc` |
| vendor/LICENSE | [開発元LICENSE](https://github.com/nathancahill/split/blob/48759432a50510e2ed762109d5a8d12a3aac9e63/LICENSE) | `f06c081f79cf6b30670928f76295b7ef9721b746db0bf2d43f034392dde28d87` |

配布物のソースマップ参照は改変していません。実行に不要なマップは同梱しません。実行時外部CDN、外部API、送信、保存は使いません。

## 検証と配置

Node.js v24.24.0の模擬DOMで実際の配布版と教材アプリを使い10項目（マウス・タッチのイベント、最小幅、幅ボタン、上下切替、狭幅時と依存不在の退避など）を確認。実ブラウザー、実端末、キーボードの実操作、Pages、WordPressは未確認です。

公開時の置き場所は `docs/demos/splitjs-document-preview/` にHTML・JS・vendor以下、`web/splitjs-document-preview/README.md` にこの説明です。
