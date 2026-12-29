import {data,evaluate} from './model.mjs';
const $=id=>document.getElementById(id);
let index=0;
function render(){const row=data.cases[index],r=evaluate(index);$('notice').textContent=row[1];$('result').textContent='確認できた条件 '+r.count+' / '+data.fields.length+' 件';$('facts').textContent=data.fields.map((f,i)=>(r.flags[i]===true?'確認済み':r.flags[i]===null?'不明':'未確認・不足')+'：'+f).join('\n');$('prediction').value='';$('feedback').textContent='先に予想を選び、理由を確認しましょう。';$('check').disabled=true;}
$('scenario').addEventListener('change',()=>{index=Number($('scenario').value);render();});
$('prediction').addEventListener('change',()=>{$('check').disabled=!$('prediction').value;});
$('check').addEventListener('click',()=>{const r=evaluate(index);$('feedback').textContent=($('prediction').value===String(r.ready)?'予想と一致。':'予想と違いました。')+' '+r.reason+' '+(r.ready?data.finish:data.next);});
$('reset').addEventListener('click',()=>{index=0;$('scenario').value='0';render();});render();