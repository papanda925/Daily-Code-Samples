// 架空の通知と確認条件。実サービスとの通信は行わない。
export const data={
  "slug": "procurement-outage-notice-lab",
  "title": "電子入札：お知らせから提出条件を整理する",
  "goal": "障害情報だけでは決まらない締切と提出先を、案件別の案内と比較して確かめる。",
  "fields": [
    "同じ案件の通知を確認",
    "入札書の受付時刻を確認",
    "指定された提出方法・提出先を確認",
    "受付票や事前手続を確認"
  ],
  "cases": [
    [
      "システム停止のみ",
      "10:10 電子提出に支障。自社案件Bの変更通知なし。",
      [
        false,
        false,
        false,
        false
      ],
      "元の締切が延びたとは言えません。案件窓口へ確認。"
    ],
    [
      "別案件Aの延期",
      "Aだけ翌営業日15時へ。自社案件Bについて記載なし。",
      [
        false,
        false,
        false,
        false
      ],
      "Aの延期はBに適用できません。"
    ],
    [
      "案件Bの紙提出案内",
      "Bの紙提出、翌営業日15時、窓口を明記。事前承諾は未確認。",
      [
        true,
        true,
        true,
        false
      ],
      "指定条件を確認しても、受付や承諾は別に確認します。"
    ],
    [
      "案件Bの詳細確認",
      "Bの受付時刻・窓口・紙提出・事前承諾の条件を確認した架空例。",
      [
        true,
        true,
        true,
        true
      ],
      "確認項目が揃いました。提出完了ではありません。"
    ]
  ],
  "baseline": "システムのお知らせだけを読んだ状態：案件の変更条件は未確認。",
  "finish": "資料上の確認項目が揃った状態。実提出の可否・受付結果は発注機関の指示で判断します。",
  "next": "別案件Aを選び、同じ停止情報でもBの締切は確定しないことを比べてください。",
  "scope": "架空の入札例です。実際の入札、送信、問い合わせは行いません。"
};
export function evaluate(i){const row=data.cases[i];if(!row)throw new RangeError('case');const flags=row[2];return {count:flags.filter(x=>x===true).length,ready:flags.every(x=>x===true),flags,reason:row[3]};}
