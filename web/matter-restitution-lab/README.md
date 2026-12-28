# ボールの跳ね返りを比べる｜Matter.js

落下するボールが床で跳ね返る高さを比べる。既存Canvas重力教材とは異なり、衝突時の反発係数を物理エンジンで変更する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/matter-restitution-lab/ （Pages反映・実ブラウザー未確認）
- [HTML](../../docs/demos/matter-restitution-lab/index.html)
- [JavaScript](../../docs/demos/matter-restitution-lab/app.js)

## 実行環境
現代的なブラウザー。Matter.js 0.20.0 を外部CDNから読み込む。ライブラリの実ロードは未確認。ログイン・位置情報・カメラは不要。架空データだけを使用する。ローカル試験ではHTMLとapp.jsを同じ場所に保存し、必要に応じてローカルHTTPサーバーで開く。

## 操作
反発係数を0.8にして「落とす」を押す。次に0にして同じ操作をする。床に当たった後の高さを比較する。

## 期待結果
0では跳ね返りが小さく、0.8では反発が大きい。床の反発係数は0、空気抵抗は0に固定する。

## 仕組み
Engine.updateで固定時間刻みのシミュレーションを進め、Bodies.circleのrestitutionで衝突時の反発を設定する。表示はCanvasで物体の座標を描く。

## 応用
簡単な教材やゲームの挙動設計に役立つ。現実の材質を測定した値ではなく、衝突モデルの設定値である。

## 切り分け
結果が表示されなければ開発者ツールのNetworkでCDN取得を確認し、Consoleのエラーを読む。組織の通信制限を回避しない。HTMLとapp.jsの配置も確認する。

## 検証・出典
公式資料：https://brm.io/matter-js/docs/classes/Engine.html
依存URL：https://cdn.jsdelivr.net/npm/matter-js@0.20.0/build/matter.min.js
生成時にHTMLの入力ID・コード・説明を静的に照合。実行可能な検査：node --check app.js。Node検査およびブラウザー実行、CDN応答、モバイル、WordPressは未確認。外部通信先に通常の接続情報は伝わるが、教材コードは入力をアップロードしない。依存ライセンスの適用条件は未確認です。利用・再配布前に確認してください。
