# テーブルの光と影｜JavaScript：全マスの照明とランプの相互条件

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-table-light-no-direct-lamps/)

全部のマスを照らす条件とランプ同士が並ばない条件を別々に調べよう。

## 遊び方

1. 3×3の盤面で上下左右（1〜4）、ランプ切替（5）。ランプは同じ行・列を照らします。
2. ランプ同士が同じ行または列にあってはいけません。全9マス点灯と競合0の両方で成功。
3. 左上・中央・右下に置く例と、同じ行に置く例を比べます。もう一度でリセット。

## 教材の焦点

点灯数と競合ペア数を別々に表示、3列固定と選択座標、成功条件の両立を明示。

[HTML本体](../../docs/demos/papanda-table-light-no-direct-lamps/index.html)。HTML単体で動作、外部通信・保存なし。

## 検査

`node web/papanda-table-light-no-direct-lamps/test.cjs` — 25項目合格（実JavaScript、模擬DOM・時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
