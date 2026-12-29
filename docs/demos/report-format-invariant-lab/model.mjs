// 架空の報告だけを扱う。伏せ字の中身や同一人物性は推定しない。
export const source=Object.freeze(['R1｜[担当伏せ]｜4件','R2｜[担当伏せ]｜7件','R3｜[場所伏せ]｜2件']);
export function expected(){return ['# 週次報告（見本）','## 対象',...source.map(x=>'- '+x)].join('\n')}
export function check(output){const a=expected().split('\n'),b=output.replace(/\r\n|\r/g,'\n').replace(/\n$/,'').split('\n');const rows=Array.from({length:Math.max(a.length,b.length)},(_,i)=>[String(i+1),a[i]??'（なし）',b[i]??'（なし）',a[i]===b[i]?'一致':'不一致']);return {rows,ok:rows.every(r=>r[3]==='一致')}}
export const cases=[expected(),expected().replace('[担当伏せ]','補った名前'),expected().replace('- R1｜[担当伏せ]｜4件\n- R2｜[担当伏せ]｜7件','- R1とR2｜[担当伏せ]｜11件'),expected().replace('7件','6件'),expected().replace('[担当伏せ]','[担当者A]'),expected()+'\n同じ担当者と推定',expected().replace('- '+source[0]+'\n- '+source[1],'- '+source[1]+'\n- '+source[0])];
export function evaluate(i){if(!cases[i])throw Error('条件不明');const r=check(cases[i]);return {...r,summary:r.ok?'条件に一致。共有の許可は別に確認。':'不一致 '+r.rows.filter(x=>x[3]==='不一致').length+'行。採用せず原文と照合。'}}
