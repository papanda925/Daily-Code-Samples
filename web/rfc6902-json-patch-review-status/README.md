# RFC 6902：下書きだけに同じJSON Patchを適用する

## ライブデモ

[GitHub Pagesで試す](https://papanda925.github.io/Daily-Code-Samples/demos/rfc6902-json-patch-review-status/)

教材フォルダーで `python -m http.server 8000 --bind 127.0.0.1` を実行し、`http://127.0.0.1:8000/` を開きます。終了は Ctrl+C。「下書き」「承認済み」を選ぶと、固定の試験条件と変更を異なる元データに適用します。「途中で失敗する見本」は下書きでtestが通ってもlabelsがnullのためaddが失敗する例です。コピーの結果を採用せず元のdraftを表示します。保存・外部通信・実アカウントなし。

作者README指定の [fast-json-patch.min.js 3.1.3](https://github.com/Starcounter-Jack/JSON-Patch/blob/c8830a7b2a3b1e027e4efeed29d520840f4952d4/dist/fast-json-patch.min.js) と [MITライセンス原文](https://github.com/Starcounter-Jack/JSON-Patch/blob/c8830a7b2a3b1e027e4efeed29d520840f4952d4/LICENSE.txt) をv3.1.3の公式固定コミットから変更せず同梱。GitHub Git blobとNodeでの再計算が一致しました。

- ブラウザー配布物 SHA256 `fa28c5178e9fb9183f1aeca22ef0c9424bb71fbd8e9202f727e6575583b34020`
- ライセンス原文 SHA256 `26593d78926902a82eb9bc7e40d1811fc381055f23516b92fe48ca8399bf02df`

Node.js v24.24.0で実配布の5条件＋模擬DOM3条件を確認。ブラウザー表示・Pagesは未確認です。予定配置は `docs/demos/rfc6902-json-patch-review-status/`（HTML・app・vendor）、`web/rfc6902-json-patch-review-status/README.md`。

## 2026-12-30 改訂

上から3手順で操作し、色と状態ラベルで適用・中止を比較する。配布物は変更していない。検査はリポジトリから `node web/rfc6902-json-patch-review-status/test.cjs`。実画面は未確認。
