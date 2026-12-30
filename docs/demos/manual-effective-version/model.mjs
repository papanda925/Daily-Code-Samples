const manual = [
  { id:'v1', updated:'2026-10-01', status:'published', team:'東',
    start:'2026-10-15', endBefore:'2026-12-15', method:'共有フォルダー', section:'第2節' },
  { id:'v1', updated:'2026-10-01', status:'published', team:'西',
    start:'2026-10-15', endBefore:null, method:'共有フォルダー', section:'第2節' },
  { id:'v2', updated:'2026-11-25', status:'published', team:'東',
    start:'2026-12-15', endBefore:null, method:'社内申請フォーム', section:'第3節' },
  { id:'v3-draft', updated:'2026-12-13', status:'draft', team:'東',
    start:'2027-01-01', endBefore:null, method:'新ワークフロー案', section:'第4節' }
];

function validDate(date) {
  if (typeof date !== 'string' || !/^20\d{2}-\d\d-\d\d$/.test(date)) return false;
  const d = new Date(date + 'T00:00:00Z');
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0,10) === date;
}
export function result(records, caseDate, team) {
  if (!validDate(caseDate) || !['東','西'].includes(team)) return { status:'needs_input' };
  const pool = records.filter(r=>r.status==='published' && r.team===team);
  if (pool.some(r=>!validDate(r.start) || (r.endBefore!==null &&
      (!validDate(r.endBefore) || r.start>=r.endBefore)))) return { status:'metadata_check' };
  const active = pool.filter(r=>r.start<=caseDate && (r.endBefore===null || caseDate<r.endBefore));
  if (active.length === 0) return { status:'no_applicable_version' };
  if (active.length > 1) return { status:'conflict', options:active.map(({id,method,section})=>({id,method,section})) };
  const {id,method,section} = active[0];
  return { status:'applies', id, method, section };
}


const extra={id:'v2-alt',updated:'2026-12-01',status:'published',team:'東',start:'2026-12-15',endBefore:null,method:'担当者受付',section:'第5節'};
export function evaluate(i){const choices=[['2026-12-14','東',manual],['2026-12-15','東',manual],['2026-12-15','西',manual],['2027-01-02','東',manual],['2026-12-15','東',[...manual,extra]],['2026-12-15','東',[...manual,{...extra,start:null}]],['2026-10-14','東',manual]];if(!choices[i])throw Error('条件不明');const [date,team,docs]=choices[i],r=result(docs,date,team);const labels={applies:'採用',conflict:'競合・保留',metadata_check:'施行日不足・保留',no_applicable_version:'該当なし・保留',needs_input:'案件情報不足・保留'};const rows=docs.map(x=>[x.id,x.updated,x.team,x.start||'不明',x.endBefore||'終了指定なし',x.method+' '+x.section,x.status==='draft'?'未発行・対象外':x.team!==team?'部門対象外':r.status==='applies'&&r.id===x.id?'採用':r.status==='conflict'&&r.options.some(o=>o.id===x.id)?'競合・保留':r.status==='metadata_check'?'保留':'対象期間外']);return {rows,summary:date+' '+team+'部門：'+labels[r.status]+(r.status==='applies'?' '+r.id+' '+r.section+' '+r.method:'。発行元に確認してください。'),result:r}}
