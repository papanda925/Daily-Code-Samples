export const rows=[{id:"練習01",paper:"受付A",digital:"受付A"},{id:"練習02",paper:"受付B",digital:null},{id:"練習03",paper:"受付C",digital:"受付D"}];
export function classify(r){return r.digital===null?"未反映":r.paper===r.digital?"反映済み":"確認待ち"}
export function compare(choices){return rows.map((r,i)=>({...r,expected:classify(r),choice:choices[i],correct:choices[i]===classify(r)}))}
