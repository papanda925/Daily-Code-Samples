# 積み木へ力を加えて崩す｜Rapier

3個の積み木を配置し、下側へ横方向の力積を加えたときの衝突と回転を観察する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/rapier-stack-impulse/ （Pages・ブラウザー動作未確認）
- [HTML](../../docs/demos/rapier-stack-impulse/index.html)
- [JavaScript](../../docs/demos/rapier-stack-impulse/app.js)

## 実行環境
現代的なブラウザー。依存版 0.17.2 の外部CDN通信が必要。HTMLとapp.jsを同じフォルダーに置き、必要なら python3 -m http.server 8000 --bind 127.0.0.1 を実行して http://127.0.0.1:8000/ を開く。終了はCtrl+C。個人情報や権限は不要。

## 操作
力積0と3で実行する。積み木の位置や傾きを比較する。実行ボタンで初期配置に戻せる。

## 期待結果
0では大きな横移動を起こさず、力積が大きいと積み木が移動・回転する場合がある。

## 仕組み
WASM版Rapierを初期化し、Worldと剛体・Colliderを作成する。applyImpulseで力積を加え、stepで時間を進める。

力積は短時間に加えられる運動量の変化を表す。重力や摩擦、衝突によって結果は変わる。今回は同じ初期配置と時間刻みを使い、最初の横方向の力積だけを変更する。Matter.js教材の反発係数とは異なり、積み重なった剛体の連鎖的な挙動を観察する。座標はモデル上の値であり、現実の積み木の強度を測定したものではない。描画は剛体の位置と回転をCanvasへ変換する。

## 応用
ゲーム内の物体挙動の学習。建築や安全設計の検証には使わない。

## 検証・切り分け
CDNとConsole、ファイル配置を確認する。通信制限を回避しない。期待結果は設計上の値で実測ではない。構文検査は app.jsをapp.mjsへコピーして node --check app.mjs。生成時の静的確認のみ。公式資料のAPI照合、依存ライセンス・配信版の最終確認、Node構文、実ライブラリ、CDN実ロード、Pages、スマホ、WordPressは最終審査で確認する。

## 出典
- https://rapier.rs/docs/user_guides/javascript/getting_started_js/
依存URL：https://cdn.jsdelivr.net/npm/@dimforge/rapier2d-compat@0.17.2/+esm

スライダーの値は「実行」を押したときに取り込む。実行中にスライダーを動かしても、その回の表示と設定は変えない。固定版の入力・表示・再初期化をNodeの代替環境で確認。実WASM、ブラウザー、公開ページの確認は未実施。
