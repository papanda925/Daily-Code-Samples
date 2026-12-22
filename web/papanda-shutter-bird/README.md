# シャッター一枚

## ライブデモ

[ブラウザーで操作する](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-shutter-bird/)

公開用HTMLを `docs/demos/papanda-shutter-bird/index.html` に配置する教材です。Pagesの配信・実ブラウザー操作は別途確認します。

## 何を体験するか

5秒で左から右へ横切る架空の鳥を、中央の得点帯で一度だけ撮影します。カメラの起動・画像撮影は行いません。座標を0〜100に正規化し、中央50との差の絶対値を得点に変換する教材です。

1. 開始を押す。PCはTabで撮影ボタンへ移動し、SpaceまたはEnterで操作。スマホはタップ。
2. 中央の破線を狙って撮影。中心から5以内は100点、15以内（5超）は50点、それ以外は0点。
3. 結果の符号付き差（負：左、正：右）と距離を比べる。
4. 再挑戦。別タブやフォーカス喪失では中断。

## コード

[公開HTML](../../docs/demos/papanda-shutter-bird/index.html) は単一ファイルで、外部ライブラリ・外部素材・通信・ログイン・カメラ権限なし。ダウンロードしてローカルでも開けます。

## 検証

同一JavaScriptのmount関数を代用DOMと仮時計で実行した27項目：

- PASS: 0 ms → x=0, 0点
- PASS: 1700 ms → x=34, 0点
- PASS: 1750 ms → x=35, 50点
- PASS: 2200 ms → x=44, 50点
- PASS: 2250 ms → x=45, 100点
- PASS: 2500 ms → x=50, 100点
- PASS: 2750 ms → x=55, 100点
- PASS: 2800 ms → x=56, 50点
- PASS: 3250 ms → x=65, 50点
- PASS: 3300 ms → x=66, 0点
- PASS: 5000 ms → x=100, 0点
- PASS: 6000 ms → x=100, 0点
- PASS: 期限5000ms
- PASS: 左右の符号
- PASS: 開始前予約なし
- PASS: 開始
- PASS: 中央を描画
- PASS: 100点で終了
- PASS: 二重撮影なし
- PASS: 再挑戦で位置初期化
- PASS: 50点判定
- PASS: 0点判定
- PASS: 時間切れ
- PASS: 描画前の期限切れも判定
- PASS: タブ中断
- PASS: blur中断
- PASS: キーリピート抑止

最初の式 `ms / 5000 * 100` では2750msの55境界が丸め誤差で外れたため、固定速度に合わせ `ms / 50` に修正し、再検査しました。任意の小数値で浮動小数点誤差がなくなるという意味ではありません。

実ブラウザーの描画・操作、実スマホ、支援技術、公開配信上の動作は未確認。時刻の計測精度とイベント遅延により、描画と判定の値がずれる場合があります。

## 一次資料

- https://tc39.es/ecma262/#sec-math.abs
- https://www.w3.org/TR/hr-time-3/#dom-performance-now
- https://html.spec.whatwg.org/multipage/imagebitmap-and-animations.html#animation-frames
