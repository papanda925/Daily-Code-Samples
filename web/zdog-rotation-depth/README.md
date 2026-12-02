# 立体風イラストを回転させる｜Zdog

奥行きの異なる円と箱を回転させ、立体風の描画がどのように変化するか観察する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/zdog-rotation-depth/ （Pages到達・実ブラウザー未確認）
- [HTML](../../docs/demos/zdog-rotation-depth/index.html)
- [JavaScript](../../docs/demos/zdog-rotation-depth/app.js)

## 実行環境
現代的なブラウザー。Zdog 1.1.3 を外部CDNから取得する。ライブラリ実ロードは未確認。ログインや位置情報・カメラ・マイクは不要。ローカルで試す場合はHTMLとapp.jsを同じフォルダーに保存する。必要ならその場所で python3 -m http.server 8000 --bind 127.0.0.1 を起動し http://127.0.0.1:8000/ を開く。終了はCtrl+C。

## 操作
0、90、180、360度に変更する。色の異なる面がどのように見えるか比較する。

## 期待結果
90度では側面の見え方が変わり、360度で初期方向に戻る。回転値も表示される。

## 仕組み
IllustrationにBoxとEllipseを追加し、rotate.yにラジアンを設定してupdateRenderGraphで再描画する。

角度を度で入力し、JavaScript側でπ÷180を掛けてラジアンに変換する。Zdogは平面的な図形を組み合わせた擬似3Dの表現に適している。物体に対する光の反射や現実の材質を物理的に計算する本格的な3Dエンジンとは異なる。同じ図形を別方向から見せるだけでも、奥行きのあるイメージを作れる。視点方向と物体の位置を混同しないよう、教材では位置や大きさを固定して回転だけを変更する。

## 応用
アイコンや立体風の説明イラストの試作向け。CADや物理シミュレーションの代用ではない。

## 切り分け
開発者ツールのNetworkでCDN取得を、Consoleで実行エラーを確認する。HTMLとapp.jsの配置を確認する。組織の通信制限を回避しない。条件を初期値に戻して再度操作する。

## 検証・出典
- https://zzz.dog/getting-started
依存URL：https://cdn.jsdelivr.net/npm/zdog@1.1.3/dist/zdog.dist.min.js
実行可能な構文検査：node --check app.js。生成時の構成確認のみ。Node構文、実ライブラリ、CDN応答、実ブラウザー、モバイル、Pages、WordPress、依存ライセンスの最終確認は未実施。CDNに通常の通信情報は伝わるが、教材コードは入力を外部送信しない。正式納品前に検査する。
