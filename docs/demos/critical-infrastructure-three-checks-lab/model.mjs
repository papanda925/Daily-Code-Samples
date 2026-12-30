// 架空ケースの資料選び。実際の事業者指定・法的報告義務は判定しない。
export const sectors=['情報通信','金融','航空','空港','鉄道','電力','ガス','行政サービス','医療','水道','物流','化学','クレジット','石油','港湾','郵便'];
export function inspect(service,equipment,event){
 if(!['retail','power','hospital'].includes(service)||!['none','planned'].includes(equipment)||!['none','suspected','unknown'].includes(event))throw Error('invalid case');
 const infra=service==='retail'?'小売自体は16分野名にない。取引上の条件は別に確認':(service==='power'?'電力':'医療')+'分野の資料で対象事業者・サービスを確認';
 const investment=equipment==='planned'?'内閣府の制度で指定事業者・特定重要設備・対象行為を照合':'この見本では設備導入の予定なし。事故報告とは別';
 const privacy=event==='suspected'?'漏えい等報告の条件を早めに確認。人数・データ・原因を調査':event==='unknown'?'状況が不明。個人データと漏えい等の事実・おそれを確認':'この見本では漏えい等の連絡なし。報告不要の認定ではない';
 return {infra,investment,privacy};
}
