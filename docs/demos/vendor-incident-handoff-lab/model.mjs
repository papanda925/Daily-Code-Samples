// 固定の架空ケース。送信処理は行わない。
export function inspect(vendor,client,own){
 if(!["unknown","restored","affected"].includes(vendor)||!["delay","normal"].includes(client)||!["unknown","normal"].includes(own))throw Error("invalid case");
 const inquiry=vendor==="unknown"?"委託範囲・データ影響と次回更新を照会":vendor==="affected"?"影響範囲と安全な復旧条件を照会":"再開機能と確認時刻を照会";
 const customer=client==="delay"?"遅延の問い合わせを記録。契約条件を確認し、未確認事項と次回更新を案内":"通常利用の報告を記録。契約上の連絡条件は別に確認";
 const closure=vendor==="restored"&&client==="normal"&&own==="normal";
 return {inquiry,customer,closure,internal:closure?"三者の業務状況が一致。データ影響・法令報告の判断は別に残す":"全体復旧は未確定。社内の担当と次の確認時刻を残す"};
}
