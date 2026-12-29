// 架空の通知と確認条件。実サービスとの通信は行わない。
export const data={
  "slug": "telecom-incident-condition-lab",
  "title": "通信障害：時間と人数の組み合わせ",
  "goal": "時間だけで結論を出さず、同一条件の時間・人数を照合する考え方を体験する。",
  "fields": [
    "対象サービスの区分を特定",
    "時間の条件を満たす",
    "人数の条件を満たす",
    "練習用の条件が適用できる"
  ],
  "cases": [
    [
      "時間だけが分かる",
      "架空の練習条件：60分以上かつ100人以上。80分、人数不明。",
      [
        true,
        true,
        null,
        null
      ],
      "人数が不明なので両条件を満たすとは言えません。"
    ],
    [
      "時間のみ達する",
      "同じ練習条件。80分、70人。",
      [
        true,
        true,
        false,
        true
      ],
      "時間は達しても人数が達しません。"
    ],
    [
      "人数のみ達する",
      "同じ練習条件。40分、150人。",
      [
        true,
        false,
        true,
        true
      ],
      "人数は達しても時間が達しません。"
    ],
    [
      "両方に達する",
      "同じ練習条件。60分、100人。",
      [
        true,
        true,
        true,
        true
      ],
      "「以上」は境界を含みます。練習条件の両方を満たします。"
    ]
  ],
  "baseline": "時間だけで判定すると、人数不明や人数不足を区別できません。",
  "finish": "この教材の仮の条件を満たす状態。法定の重大事故に該当するという判定ではありません。",
  "next": "時間だけ・人数だけ・両方の例を順番に見比べてください。",
  "scope": "60分・100人は説明専用の架空の数字です。法律の閾値ではなく、実際の報告義務はここでは判定しません。"
};
export function evaluate(i){const row=data.cases[i];if(!row)throw new RangeError('case');const flags=row[2];return {count:flags.filter(x=>x===true).length,ready:flags.every(x=>x===true),flags,reason:row[3]};}
