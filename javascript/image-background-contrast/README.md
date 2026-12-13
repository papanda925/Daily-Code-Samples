# 背景だけが変わる画像分類の参照実験

9×9の画像を配列で作るだけです。カメラ、実写真、アカウント、ファイル操作、外部ライブラリや通信は不要です。Google Teachable Machineのコードではありません。

Node.js 24.24.0でこのフォルダーから `node verify.mjs`。列は実際の形、背景の明るさ、条件Aの判定、条件Bの判定の順です。

```text
cross 40 cross cross
cross 210 corners cross
corners 40 cross corners
corners 210 corners corners
11 checks passed
```

最後の不変条件の検査は、同じ十字で背景を替えたときに黒い5画素が変わらず、背景76画素が変わること、および一様な画像でBが同点を返すことです。ここで正答しても実写真で使えるとは限りません。
