# パパンダ3Dキャラクター｜演技ギャラリー60

目的：固定のPapanda 3Dキャラクターの表情・移動・意思表示を切り替えて、ゲームに使う演出を考える。

## ライブデモ

https://papanda925.github.io/Daily-Code-Samples/demos/papanda-performance-gallery/

分類ボタンで6分類に切り替え、その分類の10個の演技から選びます。60種類。選択すると演技名・想定されるゲーム用途が表示されます。停止・再生・再開・正面・角度・速さを操作できます。スマホでは指で角度を変更できます。ゲーム本体の得点や勝敗は実装していません。物を使う行動はしぐさとして表現しています（道具・衣装は今後の別部品）。

## 同じキャラクターを使い続ける

- [固定モデル1.0.0](../papanda-character-model-v1/README.md) と [3D Character Sheet v1](../../docs/assets/papanda925-3d-character-sheet-v1.png) が正本。顔、体型、色、部品の寸法を守ります。
- [基本デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-character-webgl/) は従来のまま維持。
- [catalog.js](../../docs/demos/papanda-performance-gallery/catalog.js)：60演技の分類と用途、時刻から姿勢を作る演技パラメーター。
- [model.js](../../docs/demos/papanda-performance-gallery/model.js)：固定モデルから派生した演技専用レンダラー。形状と色は共通、演技パラメーターと顔の表情だけ変更。
- [index.html](../../docs/demos/papanda-performance-gallery/index.html)：操作UI。外部通信、外部ライブラリ、サーバー処理なし。
- AIへの指示例：「モデルの16描画部品の形状、顔、配色を保持し、catalog.jsの選択された演技だけ修正する。変更前後・他の59演技への影響をテストする。」

## 検証

- `node web/papanda-performance-gallery/test.cjs` ：60種、180姿勢、16描画部品の変換行列の有限性と60演技の相異を確認。描画APIはモック。
- `node web/papanda-performance-gallery/ui-test.cjs` ：6分類・60ボタン・用途表示・停止・角度・再開の操作ロジックを確認。DOMと描画はモック。
- 同一のGLSLと描画データ180フレームをOpenGL ES/Mesaで実描画、エラー0。公開スマホ/PCでのブラウザー操作は未確認。
- 読者向けの演技は独自に作成。ゲーム作品の固有のキャラクター・表情素材は使用していません。

## 参考

- [Khronos WebGL仕様](https://registry.khronos.org/webgl/specs/latest/1.0/)
- [Epic Games：Animation Presets](https://dev.epicgames.com/documentation/fortnite/animation-presets-in-unreal-editor-for-fortnite)
