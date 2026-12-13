# 月次提出の受領照合

PowerShell 7 の標準機能だけで、`expected.csv` のうち `received.csv` にない部署と、予定にはない受領コードを出力します。管理者権限やネット接続は不要。Windows PowerShell 5.1 にはそのまま対応しません。入力はヘッダー `DeptCode` だけの一列CSVで、すべて架空です。

## 先に参照計算を確かめる

`node verify.mjs` を実行します。Node.js v24.24.0で、通常、B02追加、受領ゼロ、予定重複、不正コードの5例の表示を確認しました。外部通信やファイルの読み書きはしません。

## PowerShell版（参考・実行未確認）

このフォルダーをコピーし、コピー先を PowerShell 7 で開いて次を実行します。社内の実行ポリシーは変更しません。ファイルを実行できない場合は、コードを読んでから実行せずにソースを検討してください。

```powershell
$PSVersionTable.PSVersion
& ./reconcile.ps1
```

| 確認用の入力 | 結果 |
|---|---|
| 同梱の2ファイル | Expected=3、Matched=2、Missing=1、Unknown=1、Duplicate receipt rows=1。未提出B02、未知X99。 |
| 受領表にB02を追記 | Expected=3、Matched=3、Missing=0、Unknown=1、Duplicate receipt rows=1。未提出は見出しのみ、未知X99。 |
| 受領表をヘッダーだけに | Expected=3、Matched=0、Missing=3、Unknown=0、Duplicate receipt rows=0。 |
| 予定表にA01を重複追記 | 警告。新規結果フォルダーなし、成功表示なし。 |
| 受領表に `=1+1` を追記 | 行番号付き警告。新規結果フォルダーなし、成功表示なし。 |

実行ごとに `result-…` フォルダーを作ります。元のファイルは読み取り専用として扱います。照合の前後で入力ファイルのハッシュを比べたい場合は、同じPowerShellで `Get-FileHash -LiteralPath expected.csv,received.csv` をそれぞれ実行します。

## 検証範囲

本文の参照計算 `verify.mjs` は Node.js v24.24.0 で実行済みです。参考の `reconcile.ps1` の実行、Excelでの表示は未確認です。
