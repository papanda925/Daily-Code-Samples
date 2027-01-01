# 3Dパンダの手振りと関節アニメーション｜WebGL

**目的：** キャラクターを立体部品から組み立て、肩を基準に回転させることで手を振る仕組みを体験する。

## ライブデモ

https://papanda925.github.io/Daily-Code-Samples/demos/papanda-character-webgl/

## 試し方

1. 手を振る、ダンス、停止を切り替えます。停止するとその姿勢が保持されます。
2. 指でドラッグするか角度を変更して、正面・斜め・横から立体を観察します。
3. 動きの速さを変え、外見は同じまま動作だけ変わることを確認します。

## キャラクターの正本

[Character Sheet v1](https://papanda925.github.io/Daily-Code-Samples/assets/papanda925-character-sheet-v1.png) と [固定ルール](../papanda-manga-viewer/CHARACTER_SOURCE.md) を参照しました。顔・おなか #FFF8F0、耳・目の周り・手足 #4A3425、目・鼻 #222222、ほっぺ #FFD7C2、アクセント #E6F3FE の色を3D素材に指定。横長の顔、丸い耳、柔らかい体型、短い手足、大きな目と小さな口を参考にした立体化の試作です。照明により画面内の色は素材値と異なります。背面や立体の厚みは原画からの補完であり、完全一致を保証するものではありません。

## 仕組み・コード

- [実装HTML](../../docs/demos/papanda-character-webgl/index.html)：外部ライブラリなしのWebGL。球面頂点を34個の楕円体に変換して描画。部品の位置、回転、拡大縮小を行列で扱う。
- 腕の付け根の移動→回転→手の移動の順に組み合わせることで、腕全体が肩を中心に動く。
- JavaScriptのrequestAnimationFrameが時刻に応じた姿勢を計算する。GPUへの描画命令はWebGLに渡す。WebGLが使えない環境では注意表示が出る。
- サーバー処理、外部スクリプト、ネットワークAPI、権限要求なし。静的ファイルのみ。
- 操作と期待結果：角度を90度にすると横向き。停止時は動作を固定して角度のみ変えられる。

## 検証

`node web/papanda-character-webgl/test.cjs` で描画命令のモックを使用したJS動作（34部品、手振り、ダンス、停止、角度、速度、色、外部JSなし）を確認。GLSLシェーダーおよび同じ頂点・変換データの48フレームをOpenGL ES/Mesaで描画し、GLエラー0、プレビュー画像を目視確認。実際のPC・スマホブラウザーでのWebGL操作確認は別途必要です。

## 参考

- [Khronos WebGL仕様](https://registry.khronos.org/webgl/specs/latest/1.0/)
- [パパンダブログのキャラクター設定記事](https://papanda925.com/?p=15447)
