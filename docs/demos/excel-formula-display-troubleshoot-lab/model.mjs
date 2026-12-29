export const initial=()=>({mode:"normal",price:1200,cached:3600});
export function mode(s,m){return {...s,mode:m,cached:m==="manual"?s.cached:s.price*3}}
export function edit(s){return {...s,price:1500,cached:s.mode==="manual"?s.cached:4500}}
export function calc(s){return {...s,cached:s.price*3}}
export function view(s){return {price:s.price,first:s.mode==="show"||s.mode==="text"?"=A2*B2":s.cached,second:s.mode==="show"?"=A3*B3":1700,reason:{normal:"計算結果を表示",show:"全数式を表示する設定",text:"C2は式ではなく文字列",manual:"保存した計算結果。再計算で更新"}[s.mode]}}
