# 固定ヘッダーとスクロール先を比べる

枠内の実際のスクロール領域にscroll-padding-topを指定し、scrollIntoViewで移動。ヘッダーはsticky。実ブラウザーでの再確認は未実施。

[ライブ教材](https://papanda925.github.io/Daily-Code-Samples/demos/css-scroll-padding-fixed-header-lab/)

- [HTMLとJavaScript](../../docs/demos/css-scroll-padding-fixed-header-lab/index.html)
- 操作は教材内の番号に従ってください。外部通信・保存・実データの変更なし。
- 検査：`node mock.cjs ../../docs/demos/css-scroll-padding-fixed-header-lab/index.html test.cjs`。模擬DOMの操作と表示状態を確認します。実ブラウザーの描画や位置の測定とは異なります。
