# 処理フローの接続先を切り替える｜React Flow

同じ開始ノードから確認・保留へ接続する辺を切り替え、ノードと辺のデータを比較する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/reactflow-edge-switch/ （Pages・ブラウザー動作未確認）
- [HTML](../../docs/demos/reactflow-edge-switch/index.html)
- [JavaScript](../../docs/demos/reactflow-edge-switch/app.js)

## 実行環境
現代的なブラウザー。依存版 12.3.6 の外部CDN通信が必要。HTMLとapp.jsを同じフォルダーに置き、必要なら python3 -m http.server 8000 --bind 127.0.0.1 を実行して http://127.0.0.1:8000/ を開く。終了はCtrl+C。個人情報や権限は不要。

## 操作
確認と保留を切り替え、線がつながる先と状態表示を確認する。

## 期待結果
接続先だけが変わり、ノード3個は残る。業務処理自体は実行されない。

## 仕組み
ReactFlowへnodesとedgesの配列を渡し、辺のtargetを選択値で変更して再描画する。

フロー図は処理を示すノードと、接続関係を表す辺に分けられる。表示上の座標と接続先IDは独立した情報である。IDを固定し、接続先だけを変更すると図のどの部分が変わったか理解しやすい。今回は選択式で辺を変更し、任意のドラッグ接続や永続保存は扱わない。既存のMermaidやCytoscape教材とは異なり、Reactコンポーネントへ状態を渡して再描画する。

## 応用
業務フロー設計UIの基礎。実処理の実行や承認は行わない。

## 検証・切り分け
CDNとConsole、ファイル配置を確認する。通信制限を回避しない。期待結果は設計上の値で実測ではない。構文検査は app.jsをapp.mjsへコピーして node --check app.mjs。生成時の静的確認のみ。公式資料のAPI照合、依存ライセンス・配信版の最終確認、Node構文、実ライブラリ、CDN実ロード、Pages、スマホ、WordPressは最終審査で確認する。

## 出典
- https://reactflow.dev/learn/concepts/building-a-flow
依存URL：https://esm.sh/@xyflow/react@12.3.6?deps=react@18.3.1,react-dom@18.3.1
