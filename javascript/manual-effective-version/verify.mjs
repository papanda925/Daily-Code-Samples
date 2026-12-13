import assert from 'node:assert/strict';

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
function result(records, caseDate, team) {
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

const eastOld={status:'applies',id:'v1',method:'共有フォルダー',section:'第2節'};
const eastNew={status:'applies',id:'v2',method:'社内申請フォーム',section:'第3節'};
const extra={id:'v2-alt',updated:'2026-12-01',status:'published',team:'東',
  start:'2026-12-15',endBefore:null,method:'担当者受付',section:'第5節'};
const bad={...extra,start:null};
const tests=[
  ['published-but-not-effective',manual,'2026-12-14','東',eastOld],
  ['effective-day',manual,'2026-12-15','東',eastNew],
  ['different-team',manual,'2026-12-15','西',eastOld],
  ['future-draft-is-not-ratified',manual,'2027-01-02','東',eastNew],
  ['unknown-team',manual,'2026-12-15','北',{status:'needs_input'}],
  ['empty-date',manual,null,'東',{status:'needs_input'}],
  ['nonexistent-date',manual,'2026-02-30','東',{status:'needs_input'}],
  ['no-applicable-period',manual,'2026-10-14','東',{status:'no_applicable_version'}],
  ['conflict',[...manual,extra],'2026-12-15','東',{status:'conflict',options:[
    {id:'v2',method:'社内申請フォーム',section:'第3節'},
    {id:'v2-alt',method:'担当者受付',section:'第5節'}]}],
  ['missing-effective-metadata',[...manual,bad],'2026-12-15','東',{status:'metadata_check'}],
  ['explicit-start-day',manual,'2026-10-15','西',eastOld]
];
for (const [label,docs,date,team,expected] of tests) {
  const actual=result(docs,date,team);
  assert.deepEqual(actual,expected,label);
  console.log(label,JSON.stringify(actual));
}
console.log('11 checks passed; no LLM used');
