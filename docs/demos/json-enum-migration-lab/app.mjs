import {statuses,accept,totals,scenario} from './model.mjs';
const $=id=>document.getElementById(id);
const percent=n=>Math.round(n/20*100)+"%";
function paint(){
  const state=$('state').value,repair=$('repair').checked;
  const rows=scenario(state,repair);
  for(const ver of ['v1','v2']){
    const t=totals(statuses[ver],rows);
    $(ver+'-parsed').textContent=t.parsed+'/20';
    $(ver+'-accepted').textContent=t.accepted+'/20';
    $(ver+'-unknown').textContent=t.unknown;
    $(ver+'-syntax').textContent=t.syntax;
    $(ver+'-rate').textContent=percent(t.accepted);
    if(ver==='v1')$('parse-rate').textContent=percent(t.parsed);
    const names={accepted:'取込OK',unknown_status:'未対応の状態',syntax_error:'構文エラー',shape_error:'項目エラー'};
    $(ver+'-r19').textContent=names[accept(rows[18],statuses[ver])];
    $(ver+'-r20').textContent=names[accept(rows[19],statuses[ver])];
  }
  $('raw19').textContent=rows[18];$('raw20').textContent=rows[19];
  $('note').textContent=state==='approved'?'比較用の承認です。実務で要確認を勝手に承認してはいけません。':state==='unknown'?'両方が知らない状態を比較しています。':'元の要確認を残して比較しています。';
  $('next').textContent=(state==='needs_review'?'旧v1の選択肢を確認し、元の値は保留。':state==='unknown'?'送る側・受ける側の契約を確認。':'状態の意味を変えずに移行することが必要。')+(repair?' R20の構文は修正済み。':' R20は構文を修正する必要があります。');
}
$('state').addEventListener('change',paint);
$('repair').addEventListener('change',paint);
$('reset').addEventListener('click',()=>{$('state').value='needs_review';$('repair').checked=false;paint()});
paint();
