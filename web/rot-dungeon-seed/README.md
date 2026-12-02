# 乱数の種からダンジョンを生成する｜ROT.js

乱数の種を変更し、部屋と通路の自動生成結果を観察する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/rot-dungeon-seed/ （Pages反映・実ブラウザー未確認）
- [HTML](../../docs/demos/rot-dungeon-seed/index.html)
- [JavaScript](../../docs/demos/rot-dungeon-seed/app.js)

## 実行環境
現代的なブラウザー。ROT.js 2.2.1 を外部CDNから読み込む。ライブラリの実ロードは未確認。架空データのみ。ログインや位置情報・マイク・カメラは不要。ローカルではHTMLとapp.jsを同じ場所に保存し、必要ならその場所で python3 -m http.server 8000 を起動して http://localhost:8000/ を開く。終了はCtrl+C。

## 操作
種42で生成し、次に43で生成する。再び42を指定して生成結果を比較する。

## 期待結果
異なる種では配置が変わり得る。同じ種では同じ条件なら再現が期待できるが、生成時間上限などの影響で保証はしない。

## 仕組み
ROT.RNG.setSeedで疑似乱数を初期化し、Map.Digger.createのコールバックで壁・通路を描画する。

ダンジョン生成では一つずつ部屋の座標を指定しなくても、アルゴリズムが候補の部屋や通路を組み合わせる。疑似乱数の初期値をseedとして保存すると、生成条件の再現を試みることができる。ただし版、オプション、生成時間制限などが変われば結果も変わり得る。生成したマップは壁と床の格子データであって、実際の建物ではない。通行可能な領域の数を表示し、単に見た目を眺めるだけでなく生成条件と出力の関係を確認する。

## 応用
ゲームステージや手続き型生成の学習向け。実施設計、実際の避難経路作成には適さない。

## 切り分け
表示が変化しない場合は開発者ツールのNetworkでCDNの取得状況、Consoleでエラー、HTMLとapp.jsの配置を確認する。組織の通信制限を回避しない。入力値や設定を一度初期状態へ戻して比較する。

## 検証・出典
- https://ondras.github.io/rot.js/doc/classes/map_digger.default.html
- https://github.com/ondras/rot.js
依存URL：https://cdn.jsdelivr.net/npm/rot-js@2.2.1/dist/rot.js
実行可能な構文検査：node --check app.js。生成時に入力ID・コード・説明を確認。Node構文検査、ライブラリ実行、CDN応答、スマートフォン、Pages、WordPressは未検証。外部通信先に通常の接続情報は伝わる。依存ライセンスと正式審査は納品前に確認する。
