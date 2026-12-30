# ロープウェイの積み荷｜JavaScript：揺れの加算と範囲を守る調整

## ライブデモ

[その場で遊ぶ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ropeway-swaying-cargo/)

現在位置・揺れ・補正を足して、荷物が範囲内か予測しよう。

## 遊び方

1. スタートで位置0。左（1）=-1、維持（2）=0、右（3）=+1。
2. 次の揺れにも符号があり、補正と合わせて足します。位置が-2〜2なら安全、範囲外で失敗。
3. 6区間以内に範囲外へ出なければ成功。最初に右を2回試して失敗し、次に揺れを打ち消して再挑戦。

## 教材の焦点

3補正の加算結果・許容範囲を明示。終了を成功と失敗で区別、終了後の揺れ表示を整理。

[HTML本体](../../docs/demos/papanda-ropeway-swaying-cargo/index.html)。HTML単体で動作、外部通信・保存なし。

## 検査

`node web/papanda-ropeway-swaying-cargo/test.cjs` — 33項目合格（実JavaScript、模擬DOM・時計）。実ブラウザー・スマホ・Pages公開表示は未確認。
