// この教材は架空の社内点検。法令適合を判定するものではない。
export function check({contract,scope,revoked,copies}){
 const before=contract&&scope;
 const closed=before&&revoked&&copies;
 return {before,closed,policy:before?"社内承認の確認項目がそろった":"契約・対象範囲の確認が必要",access:revoked?"停止確認済み":"停止結果は未確認",copies:copies?"取扱い確認済み":"取扱いは未確認",result:closed?"架空の点検項目が完了":"未確認項目が残っています"};
}
