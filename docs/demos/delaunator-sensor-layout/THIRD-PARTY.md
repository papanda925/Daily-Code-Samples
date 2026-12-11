# 同梱コードの出典とライセンス

このデモは実行時に外部CDNに接続しません。npmの配布済みUMDを取得したと称するものではありません。次の固定Gitタグから取得した実ソースを収録しています。

- [mapbox/delaunator v5.1.0/index.js](https://github.com/mapbox/delaunator/blob/v5.1.0/index.js)：ISC。ライセンスは `vendor/LICENSE-delaunator.txt`。
- [mourner/robust-predicates v3.0.2/src/orient2d.js](https://github.com/mourner/robust-predicates/blob/v3.0.2/src/orient2d.js) と [src/util.js](https://github.com/mourner/robust-predicates/blob/v3.0.2/src/util.js)：Unlicense。ライセンスは `vendor/LICENSE-robust-predicates.txt`。v3.0.2 は Delaunator v5.1.0 の [lockfile](https://github.com/mapbox/delaunator/blob/v5.1.0/package-lock.json) に記載されている版です。

`vendor/delaunator-classic.js` は、それらの `import` / `export` 宣言を取り除き、同梱する関数とクラスを関数スコープでつないだクラシックスクリプト版です。三角分割・方向判定の処理と定数は変更せず、公開するシンボルは `globalThis.Delaunator` のみです。ローカルファイルでも開ける構成にしています。

## バイト単位のSHA-256

```text
a45d04c31e66a9c58453aa54991e13a7bc61e6d81ceef578a2b9b5a3475bcac7 delaunator-classic.js
1a941d291859ebe1f6755dfbc2024686103c5ab2f31659177c01088ab88c2ca3 delaunator v5.1.0/index.js
2c4222782f88ec5df3bcf91dcd3be3505ad60d4f80e908d7e6b60a170fae1a38 robust-predicates v3.0.2/src/util.js
806986734f5596f83c90ef8099562a4e63a11a7a38ee8fb7534cd41aa258071c robust-predicates v3.0.2/src/orient2d.js
```
