# 請求書PDFの名前だけで配置予定表を点検する

実際のフォルダー、PDF、本文、個人情報を読み込まず、自動作成・移動・削除をしない練習用です。名前と配置先候補はすべて架空の文字列です。

- **実行確認済みの参照版**：`node verify.mjs`（Node.js v24.24.0 / Linux x86_64）。8行のうち配置候補2・確認6、空リスト0を確認。既存名リストだけを空にする対照では、配置候補3・確認5で、BATCHの2行はそのままです。
- **参考PowerShell版（未実行）**：`review-name-plan.ps1` は文字列の比較計画をPowerShell 7向けに書いた資料です。ファイル操作コマンドはありません。Node.jsの結果をPowerShellで確認したとは扱いません。

| 判定 | 見るもの |
|---|---|
| NAME | 規則と違う区切りなど。名前を勝手に直さない |
| DEPT | 対応表にない部署コード |
| MONTH | 対象外の年月 |
| BATCH | 今回のリスト中で配置先が重なる（2行とも確認） |
| EXISTS | 既存名メモと重なる |
| CANDIDATE | メモ上は配置候補。移動・承認済みではない |

[Microsoft Learn：PowerShellの正規表現](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_regular_expressions?view=powershell-7.5)
