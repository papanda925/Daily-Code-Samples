# input type=week：週番号から当番の月曜・日曜を求める

ISO週の年と各日の日付は一致しないことがあります。プリセットと文字入力で年末年始を比べます。

## ライブデモ

https://papanda925.github.io/Daily-Code-Samples/demos/html-week-roster-boundary/


## まず試す

`index.html` を保存し、JavaScriptを有効にしたブラウザーで開きます。外部ライブラリ、サーバー、アカウントは不要です。端末の週入力が使えるかを値の保持・無効値の挙動で判定し、非対応では文字入力を出します。対応環境でも〈文字で入力する〉へ切り替えられます。

- 〈2025-W01〉：2024-12-30（月）〜2025-01-05（日）。
- 〈2026-W53〉：2026-12-28（月）〜2027-01-03（日）。
- 〈2027-W01〉：2027-01-04（月）〜2027-01-10（日）。
- 文字入力で `2025-W53` を表示すると、2025年の範囲は W01〜W52 と表示し、以前の当番表は隠れます。

## ここを見る／条件を変える

1月4日を含む週の月曜を起点に、指定された週の月曜を計算し、さらに6日足して日曜を出します。日曜始まりの配置や業務上の締め日とは別です。教材は1900〜2099の4桁年に限定。時刻を対象にしないため、日付計算をUTCにそろえています。

## 安全と検証

架空当番のみ。登録・保存・通信なし。Node.js v24.24.0で14項目をTZ=UTC・Asia/Tokyo・America/New_Yorkでそれぞれ実行し、同じ結果。実際の計算、1900〜2099の週を走査した不変条件、模擬DOMの対応／非対応分岐、無効入力の表示を確認しました。ネイティブの週ピッカー、実ブラウザー、モバイル、アクセシビリティ支援技術、Pages/WPは未実測です。

一次資料：[WHATWG Week state](https://html.spec.whatwg.org/multipage/input.html#week-state-(type=week))・[Weeks](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#weeks)・[ISO 8601-1:2019](https://www.iso.org/standard/70907.html)。

正式配置：`docs/demos/html-week-roster-boundary/index.html` と `web/html-week-roster-boundary/README.md`。
