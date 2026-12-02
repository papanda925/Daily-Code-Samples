# 文字から楽譜を描いて音符の長さを比べる｜abcjs

自作の単純な音列をABC記法で表し、音符の長さを変更して楽譜の記号を比較する。音声再生はしない。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/abcjs-note-duration/ （Pages・ブラウザー動作未確認）
- [HTML](../../docs/demos/abcjs-note-duration/index.html)
- [JavaScript](../../docs/demos/abcjs-note-duration/app.js)

## 実行環境
現代的なブラウザー。依存版 6.4.4 の外部CDN通信が必要。HTMLとapp.jsを同じフォルダーに置き、必要なら python3 -m http.server 8000 --bind 127.0.0.1 を実行して http://127.0.0.1:8000/ を開く。終了はCtrl+C。個人情報や権限は不要。

## 操作
四分音符と二分音符を切り替え、ABC文字列と楽譜を比較する。

## 期待結果
四分音符では4音、二分音符では2音を1小節に表示する。

## 仕組み
X、M、L、Kなどのヘッダーと音列からABC文字列を作成し、ABCJS.renderAbcでSVGの楽譜を組版する。

ABC記法は音の高さや長さをテキストで表す方法である。L:1/4を指定すると基準音長は四分音符になる。C2は基準の2倍の長さを表す。拍子4/4の1小節には四分音符4個分が収まるため、C D E FとC2 D2を比較できる。教材の音列は説明用に作成したものであり、既存楽曲の再現ではない。組版の成功は音楽的な演奏や聴覚の評価とは異なる。

## 応用
楽譜入力UIや音楽記法の学習。実際の音声再生や楽曲配信は行わない。

## 検証・切り分け
CDNとConsole、ファイル配置を確認する。通信制限を回避しない。期待結果は設計上の値で実測ではない。構文検査は node --check app.js。生成時の静的確認のみ。公式資料のAPI照合、依存ライセンス・配信版の最終確認、Node構文、実ライブラリ、CDN実ロード、Pages、スマホ、WordPressは最終審査で確認する。

## 出典
- https://docs.abcjs.net/visual/overview
依存URL：https://cdn.jsdelivr.net/npm/abcjs@6.4.4/dist/abcjs-basic-min.js
