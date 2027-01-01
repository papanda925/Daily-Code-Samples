# 初めての3D：回る立方体

目的：HTMLファイルを1つ保存し、WebGLで立方体を描き、速度を1か所変えて比較する。

## ライブデモ

https://papanda925.github.io/Daily-Code-Samples/demos/papanda-first-webgl-cube/

## まず試す

1. [index.html](../../docs/demos/papanda-first-webgl-cube/index.html) の全文を取得し、UTF-8のHTMLファイルとして保存する（拡張子 .html）。
2. WebGL対応ブラウザーで開く。専用ライブラリ、サーバー、外部通信は不要（デモページの取得時は通信が必要）。
3. 速さを変え、停止・再生・最初からを試す。色の違う面が順に現れることを観察する。

## ここを見る

- faceData：6面、面ごとに4頂点、各面を2三角形に分ける。
- vertexSource：時間から回転する位置と、画面の縦横比に合わせた正投影を計算する。
- fragmentSource：面の色を描く。今回は光源や陰影の計算はしない。
- nextAngle：秒単位の時間差と速さで角度を進める。
- draw：描画領域の更新、深度検査、描画、次のフレーム予約。
- 失敗：WebGLが使えない場合はエラー表示。文書を開き直しても利用できない場合は端末・ブラウザーの対応を確認する。
- 停止中または速度0でも描画予約は続く。ページを閉じる際は通常時にリソース破棄する。

## 検査

`node web/papanda-first-webgl-cube/test.cjs` で頂点・添字・回転計算を検査できる。制作時、同じ検査をJavaScript V8上で実施し全項目合格。実WebGLシェーダーのコンパイル・ブラウザー表示・公開到達は未確認。

## 公式資料

- https://registry.khronos.org/webgl/specs/latest/1.0/
- https://html.spec.whatwg.org/multipage/canvas.html#the-canvas-element
- https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame
