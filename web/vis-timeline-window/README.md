# タイムラインの表示期間を切り替える｜vis-timeline

架空の3作業の予定を時間軸に表示し、表示期間を変更しても予定そのものは変わらないことを確認する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/vis-timeline-window/ （Pages・ブラウザー動作未確認）
- [HTML](../../docs/demos/vis-timeline-window/index.html)
- [JavaScript](../../docs/demos/vis-timeline-window/app.js)

## 実行環境
現代的なブラウザー。依存版 7.7.3 の外部CDN通信が必要。HTMLとapp.jsを同じフォルダーに置き、必要なら python3 -m http.server 8000 --bind 127.0.0.1 を実行して http://127.0.0.1:8000/ を開く。終了はCtrl+C。個人情報や権限は不要。

## 操作
全期間、3日間を押して見える期間を比べる。タイムラインのスクロールも試す。

## 期待結果
全期間は12月1〜10日、短い範囲は12月4〜7日。登録された作業は3件のまま。

## 仕組み
DataSetで予定を作成し、TimelineのsetWindowで表示開始・終了時刻を変更する。getWindowで表示範囲を取得する。

開始日と終了日を持つ予定と、画面に表示する期間は別の情報である。表示期間から外れた予定は削除されたわけではない。ズーム操作によって時間軸の目盛りも変わり、同じ期間の作業でも表示上の幅が違って見える。今回は日付をローカル時刻の正午ではなく0時のDateとして生成し、端末のタイムゾーンで表示する。共有日程ではタイムゾーンを揃える必要がある。

## 応用
工程や作業期間の表示UIに応用する。保存・通知・権限管理は未実装。

## 検証・切り分け
CDNとConsole、ファイル配置を確認する。通信制限を回避しない。期待結果は設計上の値で実測ではない。構文検査は node --check app.js。生成時の静的確認のみ。公式資料のAPI照合、依存ライセンス・配信版の最終確認、Node構文、実ライブラリ、CDN実ロード、Pages、スマホ、WordPressは最終審査で確認する。

## 出典
- https://visjs.github.io/vis-timeline/docs/timeline/
依存URL：https://cdn.jsdelivr.net/npm/vis-timeline@7.7.3/standalone/umd/vis-timeline-graph2d.min.js
