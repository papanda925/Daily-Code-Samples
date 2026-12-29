export const initial=()=>({codes:["IT-0012","HR-0025","AC-0033"],fixed:["IT","",""]});
export function prefix(s){const i=s.indexOf("-");return i>0?s.slice(0,i):"要確認"}
export function fill(s){return {...s,fixed:s.codes.map(prefix)}}
export function edit(s){return {...s,codes:[...s.codes.slice(0,1),"X-0001",...s.codes.slice(2)]}}
export function rows(s){return s.codes.map((code,i)=>({code,fixed:s.fixed[i]||"未入力",formula:prefix(code)}))}
