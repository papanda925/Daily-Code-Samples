// 架空の通知と確認条件。実サービスとの通信は行わない。
export const data={
  "slug": "telemedicine-invitation-check-lab",
  "title": "オンライン診療：案内・認証・相互本人確認",
  "goal": "転送された案内から接続する前に、何を患者が確認し、何を医療機関が整えるかを区別する。",
  "fields": [
    "既知の窓口で予約を確認",
    "正式な接続方法を確認",
    "指定された認証を確認",
    "診療相手の確認方法を確認"
  ],
  "cases": [
    [
      "家族から転送だけ",
      "家族から予約リンクが転送された。既知の窓口で確認していない。",
      [
        false,
        false,
        false,
        false
      ],
      "家族を信頼していても予約との対応は未確認。正式窓口へ。"
    ],
    [
      "日時一致だけ",
      "以前の予約画面に同じ日時があるが、接続先は未確認。",
      [
        true,
        false,
        false,
        false
      ],
      "時刻一致は転送リンクの正しさを証明しません。"
    ],
    [
      "正式なアプリへログイン",
      "窓口で予約と方法を確認し、公式アプリで認証済み。",
      [
        true,
        true,
        true,
        false
      ],
      "ログインは利用者の認証。診療相手の確認は別です。"
    ],
    [
      "相互確認方法も案内済み",
      "正式窓口、接続・認証、相互確認方法を確認した架空例。",
      [
        true,
        true,
        true,
        true
      ],
      "確認方法が揃いました。実際の診療や本人確認が完了したわけではありません。"
    ]
  ],
  "baseline": "転送文だけでは、予約と接続先を確認できません。",
  "finish": "必要な確認方法が揃った状態。実際の診療では医療機関の案内に従います。",
  "next": "ログイン済みの例を選び、診療相手の確認が残る理由を見てください。",
  "scope": "架空の例です。予約・実接続・医療判断はしません。個人情報も入力しません。"
};
export function evaluate(i){const row=data.cases[i];if(!row)throw new RangeError('case');const flags=row[2];return {count:flags.filter(x=>x===true).length,ready:flags.every(x=>x===true),flags,reason:row[3]};}
