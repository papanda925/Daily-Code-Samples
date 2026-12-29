# 病院BCP訓練：割合の分母を選ぶ

[体験教材](https://papanda925.github.io/Daily-Code-Samples/demos/hospital-bcp-denominator-lab/)

同じ1,845施設でも、何を分母とした割合なのかを説明できるようにする。

厚労省2026年3月末時点の公表集計を使います。全対象8,102、有効回答5,736、BCP策定回答4,278、訓練実施回答1,845。個別の病院の実績を推定するものではありません。

1. 分母をBCP策定回答4,278に選び、訓練実施1,845を割る。
2. 有効回答5,736、全対象8,102に変えて、同じ分子でも率が変わることを確認。
3. 訓練実施と復旧成功を区別する条件を選ぶ。

分母と分子、調査時点をセットにして記載します。実施の回答だけでは、復旧能力や監査結果は説明できません。未回答施設を勝手に「いいえ」と扱わないことが重要です。

- model.mjs：条件と比較結果を計算し、理由を返す。
- app.mjs：条件変更と判定、リセットを画面に反映。
- `node concepts/hospital-bcp-denominator-lab/test.mjs` と `node concepts/hospital-bcp-denominator-lab/test-ui.mjs` で計算と模擬DOMを検査。

- [厚労省：病院調査（p.19–20）](https://www.mhlw.go.jp/content/10808000/001705951.pdf#page=19)
- [厚労省：医療分野サイバー対策](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryou/johoka/cyber-security.html)
