# 信号の振幅とRMSを比べる｜Meyda

音を鳴らさずに生成した正弦波の振幅を変え、音の特徴量RMSを計算する。

## ライブデモ
https://papanda925.github.io/Daily-Code-Samples/demos/meyda-rms-amplitude/ （Pages・ブラウザー動作未確認）
- [HTML](../../docs/demos/meyda-rms-amplitude/index.html)
- [JavaScript](../../docs/demos/meyda-rms-amplitude/app.js)

## 実行環境
現代的なブラウザー。依存版 5.6.3 の外部CDN通信が必要。HTMLとapp.jsを同じフォルダーに置き、必要なら python3 -m http.server 8000 --bind 127.0.0.1 を実行して http://127.0.0.1:8000/ を開く。終了はCtrl+C。個人情報や権限は不要。

## 操作
振幅0、0.5、1へ変更し、波形とRMSを比較する。

## 期待結果
窓関数なしの正弦波で振幅0は0、0.5は約0.354、1は約0.707。

## 仕組み
512点のFloat32Arrayを作り、Meyda.extractでrmsを取得する。窓関数はrectに設定する。

RMSは各サンプルの二乗の平均の平方根であり、符号の正負が打ち消し合う単純平均とは異なる。整数周期の正弦波では振幅を√2で割った値が理論RMSとなる。窓関数を設定すると振幅の分布が変わるため、期待値は窓なし条件に限定する。音量の聴覚的な感じ方やデシベル値とRMSを同一視しない。マイク入力、録音、音声再生は不要である。

## 応用
音声特徴量の学習。実際の音量測定や健康評価に用いない。

## 検証・切り分け
CDNとConsole、ファイル配置を確認する。通信制限を回避しない。期待結果は設計上の値で実測ではない。構文検査は node --check app.js。生成時の静的確認のみ。公式資料のAPI照合、依存ライセンス・配信版の最終確認、Node構文、実ライブラリ、CDN実ロード、Pages、スマホ、WordPressは最終審査で確認する。

## 出典
- https://github.com/meyda/meyda/blob/main/docs/audio-features.md
依存URL：https://cdn.jsdelivr.net/npm/meyda@5.6.3/dist/web/meyda.min.js
