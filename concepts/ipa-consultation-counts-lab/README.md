# 相談件数の読み方

[体験教材](https://papanda925.github.io/Daily-Code-Samples/demos/ipa-consultation-counts-lab/)

302件→309件は7件、約2.3%増。見出しを選択し、根拠と限界を確かめる教材です。公表の総数はIPAの[第2四半期](https://www.ipa.go.jp/security/support/reports/2026q2outline.html)、[第3四半期](https://www.ipa.go.jp/security/support/reports/2026q3outline.html)、[個人向け](https://www.ipa.go.jp/security/anshin/reports/2026q3outline.html)から。相談原記録や被害発生総数は扱いません。

- model.mjs：差・比率を計算し、選んだ見出しの根拠を返す。
- app.mjs：選択と判定を画面に反映。リセットで再挑戦。
- node concepts/ipa-consultation-counts-lab/test.mjs と node concepts/ipa-consultation-counts-lab/test-ui.mjs：計算と模擬DOM操作を検査。
