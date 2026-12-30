import {evaluate} from './model.mjs';
const $=id=>document.getElementById(id);
const reasons={applies:"正式状態・部門・適用期間が一致する資料が一つです。",conflict:"正式な候補が複数。改訂日が新しいだけで選ばず、優先規程を確認します。",metadata_check:"同じ部門の正式資料に施行日などの不足があります。発行元へ確認します。",no_applicable_version:"対象期間に当てはまる正式版がありません。過去の資料や移行通知を確認します。",needs_input:"案件の条件を確認します。"};
function render(){
 const r=evaluate(Number($('scenario').value));
 const rows=r.rows.map(row=>{
   const tr=document.createElement('tr');
   for(const [i,s] of row.entries()){
     const td=document.createElement('td');td.textContent=s;
     if(i===row.length-1)td.dataset.kind=s==="採用"?"ok":/保留|不足|競合|未確認/.test(s)?"hold":"neutral";
     tr.append(td);
   }
   return tr;
 });
 $('rows').replaceChildren(...rows);
 $('selected').textContent=r.result.status==="applies"?"採用："+r.result.id+" "+r.result.section+"｜"+r.result.method:"提出先：未確定";
 $('reason').textContent=reasons[r.result.status];
 $('summary').textContent=r.summary;
}
$('scenario').addEventListener('change',render);render();
