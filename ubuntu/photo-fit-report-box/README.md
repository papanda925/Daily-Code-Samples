# 報告書用画像を枠内へ一括縮小

`bash demo.sh` を実行してください。動作確認環境は Debian 13 x86_64、Bash 5.2.37、ImageMagick 7.1.1-43。GNU coreutils と書き込み可能な一時フォルダーが前提です。実画像を使う必要はありません。

スクリプトが新しい一時フォルダーに円の合成PNGを作り、同じフォルダーの `source` を読み、`report` に結果を書きます。実写真の取り込み、外部通信、既存ファイルの変更、削除はしません。

| 画像 | 元の寸法 | 出力寸法 |
|---|---|---|
| small.png | 320×240 | 320×240 |
| tall.png | 900×1600 | 338×600 |
| wide.png | 1600×900 | 800×450 |

出力の最後に `3 source files unchanged.` と出れば、元画像のSHA-256は照合に通っています。結果は `Output:` で示す場所を開きます。失敗したときは、途中まで作った出力を報告書に使いません。

`geometry='800x600>'` を `geometry='800x600'` に変えると、小画像も800×600へ拡大します。合成画像で両方の条件を実行確認しました。実際の写真の自動回転、画質、位置情報、Word表示はこの教材の検証範囲外です。

[ImageMagick公式：Image Geometry](https://imagemagick.org/command-line-processing/#geometry)
