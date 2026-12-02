# 架空の予定をカレンダー上で移動する｜FullCalendar

カレンダー上の予定を操作し、表示日とデータが更新される関係を学ぶ。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/fullcalendar-event-move/ （Pages反映・実ブラウザー未確認）
- [HTML](../../docs/demos/fullcalendar-event-move/index.html)
- [JavaScript](../../docs/demos/fullcalendar-event-move/app.js)

## 実行環境
現代的なブラウザー。FullCalendar 6.1.20 を外部CDNから読み込む。ライブラリの実ロードは未確認。架空データのみ。ログインや位置情報・マイク・カメラは不要。ローカルではHTMLとapp.jsを同じ場所に保存し、必要ならその場所で python3 -m http.server 8000 を起動して http://localhost:8000/ を開く。終了はCtrl+C。

## 操作
予定を1日後へを押す。表示された日付を確認する。PCでは予定をドラッグして別の日に移動することもできる。予定を戻すで初期日に戻す。

## 期待結果
初期日は2026-12-03、ボタンで12-04に移る。ドラッグ後は移動先の日付を表示する。

## 仕組み
Calendarへ架空の終日イベントを登録し、Event.moveDatesで日付を移動、eventDropでドラッグ結果を取得する。resetはsetStartで戻す。

カレンダーの表示位置とイベントの開始日を別々に管理すると、見た目だけが移動して保存データが更新されない問題が起こる。FullCalendarはイベントオブジェクトに開始日時を持たせ、メソッドで状態を変更する。本例では終日イベントに限定し、UTCとローカル時刻の混同を避けるためstartStrの日時文字列を観察する。ドラッグが難しい場合もボタンで同じ状態を変更できる。ページを再読み込みすると初期値に戻る。共有予定表に使うなら保存API、変更権限、同時編集やタイムゾーンの扱いが必要だ。

## 応用
社内予定表や作業計画UIの試作向け。実際の予約・通知・保存は行わない。

## 切り分け
表示が変化しない場合は開発者ツールのNetworkでCDNの取得状況、Consoleでエラー、HTMLとapp.jsの配置を確認する。組織の通信制限を回避しない。入力値や設定を一度初期状態へ戻して比較する。

## 検証・出典
- https://fullcalendar.io/docs/upgrading-from-v6-js
- https://fullcalendar.io/docs/eventDrop
- https://fullcalendar.io/docs/event-object
依存URL：https://cdn.jsdelivr.net/npm/fullcalendar@6.1.20/index.global.min.js
実行可能な構文検査：node --check app.js。生成時に入力ID・コード・説明を確認。Node構文検査、ライブラリ実行、CDN応答、スマートフォン、Pages、WordPressは未検証。外部通信先に通常の接続情報は伝わる。依存ライセンスと正式審査は納品前に確認する。
