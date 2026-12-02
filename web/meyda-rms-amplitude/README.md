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
Node.js 22.16.0で固定app.js（Git blob SHA ea713593e27b25229d7923bfb9961550358b6f27）の構文検査と模擬DOM/API検査を実施した。振幅0→0.000、0.5→0.354、1→0.707の期待値に一致し、512点の描画命令を確認。再現するには node --check ../../docs/demos/meyda-rms-amplitude/app.js と node test.cjs を実行する。模擬RMS計算は実Meydaそのものではない。実Meyda・CDN実ロード・ブラウザー描画・Pages・スマートフォン・WordPressは未確認。公式v5.6.3のRMS実装・音声特徴量資料・package.jsonのMIT表記を確認済み。CDNとConsole、ファイル配置を確認し、通信制限を回避しない。

## 出典
- https://github.com/meyda/meyda/blob/v5.6.3/docs/audio-features.md
- https://github.com/meyda/meyda/blob/v5.6.3/src/extractors/rms.ts
- https://github.com/meyda/meyda/blob/v5.6.3/package.json
依存URL：https://cdn.jsdelivr.net/npm/meyda@5.6.3/dist/web/meyda.min.js
