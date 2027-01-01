# papanda925 3D Character Model v1.0.0

シリーズ共通モデル。元のアニメ調ライブデモ（dd8bb5030dff4830e1c58c4fb5edbac0a080ddcc）を正本として、同じ造形を共通のJavaScript部品に分離しました。既存のライブデモは変更しません。

## 正本・設定画

- [3D Character Sheet v1](../../docs/assets/papanda925-3d-character-sheet-v1.png) ／ [公開画像](https://papanda925.github.io/Daily-Code-Samples/assets/papanda925-3d-character-sheet-v1.png)
- [2D Character Source](../papanda-manga-viewer/CHARACTER_SOURCE.md)
- [従来の完成ライブデモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-character-webgl/)
- [固定モデルのソース](character-model-v1.js)

## 固定するものと演技

| 固定（別版を作るとき以外は変更しない） | 差し替え可能 |
|---|---|
| 顔・頭身、耳・目・頬の位置、体型、配色、材質、モデルの部品構造 | 見る角度、表情、肩の動き、時刻、ゲームの設定 |
| 顔・おなか #FFF8F0、茶色 #4A3425、目・鼻・口 #222222、ほっぺ #FFD7C2、背景 #E6F3FE | 背景・衣装・小物は将来の別レイヤーとして追加（v1では追加API未実装） |

完成デモの16描画部品（背景2部品を含む）を保持。頭部の表情はシェーダー内で描画し、見た目の特徴を保持する。正面・斜め45°・側面90°・背面180°と、驚く・考える・うれしい・手振りの8ビューポーズを同じモデルから描いた設定画です。表情の変更で全モデル行列が一致することをテスト済み。アニメ調の立体的な補完であって、2D原画の完全一致ではありません。

## 共通モデルの使い方

同じファイルを別ゲームに同梱し、HTMLのscriptで読み込む。外部ライブラリ・通信なし。

~~~html
<canvas id="panda" width="440" height="390" style="width:100%;height:390px"></canvas>
<script src="character-model-v1.js"></script>
<script>
const actor = PapandaCharacterV1.create(document.getElementById('panda'));
function loop(ms) {
  actor.draw({ angle: 0, time: ms / 1000, motion: 'wave', expression: 'smile' });
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
</script>
~~~

- angle はラジアン（90° = Math.PI / 2）。
- motion は idle / wave / dance。
- expression は smile / surprised / thinking / happy。
- time は秒。ゲーム側で時刻を止めればポーズを固定できる。
- ゲームの得点、レベル、衣装、画面設計はモデルの外側に保持する。
- 1枚のcanvasごとに1インスタンスを作り、不要になれば dispose() を呼ぶ。

## AIへの依頼の例

「PapandaCharacterV1の1.0.0をそのまま使う。固定の顔・体・配色・描画処理を編集しない。motion と expression をゲームの状態に応じて変更する。新しい効果は別のコードに分離。元の手振りや正面表示を回帰テストで確認する。」

## 検証

`node web/papanda-character-model-v1/test.cjs`。8ポーズの命令と16部品、表情変更時の行列一致、無効なポーズ拒否をJavaScriptで確認。設定画は同じ頂点・変換・GLSLをOpenGL ES/Mesaで実描画し8枚エラー0を確認。PC・スマホの公開ブラウザーでの実動作は未確認。モデルの形または色を変えた場合は上書きではなく新しい版を作る。
