function minutes(time) {
  if (typeof time !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return null;
  const [h,m]=time.split(':').map(Number);
  return h*60+m;
}
export function baseline(time) {
  const value=minutes(time);
  if (value===null) return '要確認';
  return value>=22*60 || value<6*60 ? '夜間' : '日中';
}
export function candidate(time) {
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

// 二つの修正条件を独立に切り替える。実際のAIの判断ではない。
export function revised(time,night,blank){const v=minutes(blank?time:time||'09:00');if(v===null)return '要確認';return v>=22*60||(night&&v<6*60)?'夜間':'日中';}
export function evaluate(night,blank){const sets=[['通常例',ordinary],['以前の失敗',regression],['境界',boundary]];const groups=sets.map(([name,items])=>{const rows=items.map(({time,expected})=>({time,expected,actual:revised(time,night,blank),base:baseline(time)}));return {name,rows,pass:rows.filter(r=>r.expected===r.actual).length,total:rows.length}});return {groups,total:groups[0].pass+groups[1].pass,summary:night&&blank?'二つの修正が有効。固定例・境界も合格。':night?'深夜は修正済み。空欄を09:00に補ってしまう。':blank?'空欄は修正済み。午前0時台を日中にしてしまう。':'通常例は合格しても、深夜と空欄で前の誤りが再発。'}}