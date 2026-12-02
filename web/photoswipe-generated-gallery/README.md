# 生成画像のギャラリーを操作する｜PhotoSwipe

3枚の自作図形画像をギャラリーに表示し、画像の切り替え・拡大・終了操作を試す。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/photoswipe-generated-gallery/ （Pages・ブラウザー動作未確認）
- [HTML](../../docs/demos/photoswipe-generated-gallery/index.html)
- [JavaScript](../../docs/demos/photoswipe-generated-gallery/app.js)

## 実行環境
現代的なブラウザー。依存版 5.4.4 の外部CDN通信が必要。HTMLとapp.jsを同じフォルダーに置き、必要なら python3 -m http.server 8000 --bind 127.0.0.1 を実行して http://127.0.0.1:8000/ を開く。終了はCtrl+C。個人情報や権限は不要。

## 操作
青の画像を開き、次・前へ移動する。閉じるボタンまたはEscapeで戻る。

## 期待結果
3枚の画像が順番に表示され、選択番号が更新される。閉じると元の画面へ戻る。

## 仕組み
Canvasで生成した画像をdataSourceへ配列として渡し、PhotoSwipeのindexとinitで指定画像を開く。changeで番号を表示する。

画像のデータと、ギャラリーの表示順序は配列で管理する。画像寸法を明示することで表示領域を計算できる。この例は外部の写真を取得せず、Canvasで色と数字を描いたPNGを生成する。写真の撮影位置や人物情報は含まない。閉じたギャラリーを再利用するのではなく、開くたびにインスタンスを作る。画像の元データは拡大操作によって変わらない。

## 応用
自社資料の画像閲覧UIの学習。実資料の閲覧権限と画像の代替テキストは別途設計する。

## 検証・切り分け
CDNとConsole、ファイル配置を確認する。通信制限を回避しない。期待結果は設計上の値で実測ではない。構文検査は app.jsをapp.mjsへコピーして node --check app.mjs。生成時の静的確認のみ。公式資料のAPI照合、依存ライセンス・配信版の最終確認、Node構文、実ライブラリ、CDN実ロード、Pages、スマホ、WordPressは最終審査で確認する。

## 出典
- https://photoswipe.com/data-sources/
依存URL：https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe.esm.js
