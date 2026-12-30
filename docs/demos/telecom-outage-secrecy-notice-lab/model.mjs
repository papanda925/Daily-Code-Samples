const wording={investigating:'調査中',excluded:'対象外と確認',leaked:'漏えい確認',none:'記載なし'};
export function inspect(service,partner,time){
 if(!['outage','restored','none'].includes(service)||!Object.hasOwn(wording,partner)||!Object.hasOwn(wording,time))throw Error('invalid');
 const availability=service==='outage'?'音声通話に障害':service==='restored'?'音声通話は復旧':'音声通話の状態は記載なし';
 const secrecy='相手先：'+wording[partner]+'／時刻：'+wording[time];
 const topics=[partner,time];
 const handoff=(topics.includes('leaked')?'対象者・情報の範囲と公式対応を確認':topics.some(x=>x==='investigating'||x==='none')?'情報の未確認項目を続報で確認':'二項目は対象外と確認。他項目の状態は断定しない')+(service==='outage'?'。通話の復旧案内も確認':'。復旧と情報調査は別');
 return {availability,secrecy,handoff};
}