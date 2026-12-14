import assert from 'node:assert/strict';

function minutes(time) {
  if (typeof time !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return null;
  const [h,m]=time.split(':').map(Number);
  return h*60+m;
}
function baseline(time) {
  const value=minutes(time);
  if (value===null) return '要確認';
  return value>=22*60 || value<6*60 ? '夜間' : '日中';
}
function candidate(time) {
  const value=minutes(time || '09:00');
  if (value===null) return '要確認';
  return value>=22*60 ? '夜間' : '日中';
}

const ordinary=[
  '06:30','07:00','08:30','09:00','10:15','11:00','12:00','12:45',
  '13:00','14:30','15:00','16:40','17:00','18:30','19:15','20:00',
  '21:00','21:30'
].map(time=>({time,expected:'日中'}));
const regression=[
  {time:'00:05',expected:'夜間'},
  {time:'',expected:'要確認'}
];
const boundary=[
  {time:'21:59',expected:'日中'},{time:'22:00',expected:'夜間'},
  {time:'23:59',expected:'夜間'},{time:'00:00',expected:'夜間'},
  {time:'05:59',expected:'夜間'},{time:'06:00',expected:'日中'},
  {time:'24:00',expected:'要確認'}
];
const score=(fn,set)=>set.filter(({time,expected})=>fn(time)===expected).length;
assert.deepEqual([score(baseline,ordinary),score(candidate,ordinary)],[18,18]);
assert.deepEqual([score(baseline,regression),score(candidate,regression)],[2,0]);
assert.deepEqual([score(baseline,boundary),score(candidate,boundary)],[7,5]);
assert.equal(candidate('00:05'),'日中');
assert.equal(candidate(''),'日中');
assert.equal(baseline('00:05'),'夜間');
assert.equal(baseline(''),'要確認');
for (const [label,cases] of [['ordinary',ordinary],['fixed-failures',regression],['boundary',boundary],
    ['headline-total',[...ordinary,...regression]]]) {
  console.log(label,'base='+score(baseline,cases)+'/'+cases.length,
    'candidate='+score(candidate,cases)+'/'+cases.length);
}
console.log('7 assertions passed; no LLM used');
