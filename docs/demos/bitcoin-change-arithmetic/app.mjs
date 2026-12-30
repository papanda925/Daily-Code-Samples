import {cases,split} from './model.mjs';
const $=id=>document.getElementById(id),fmt=n=>n.toLocaleString('ja-JP');
function paint(){
 const [ins,p,f]=cases[+$('choice').value];
 $('inputs').textContent=ins.map(fmt).join(' + ')+' sat';$('payment').textContent=fmt(p)+' sat';$('fee').textContent=fmt(f)+' sat';
 $('result').textContent='まだ計算していません。';$('breakdown').hidden=true;
}
$('choice').value='0';$('choice').addEventListener('change',paint);
$('check').addEventListener('click',()=>{
 const [ins,p,f]=cases[+$('choice').value],r=split(ins,p,f),total=ins.reduce((a,b)=>a+b,0);
 if('shortBy' in r){
   $('result').textContent='想定条件に '+fmt(r.shortBy)+' sat 不足。取引の内訳は作れません。';$('breakdown').hidden=true;return;
 }
 $('result').textContent='お釣り '+fmt(r.change)+' sat／出力 '+r.outputs+'件。検算：'+fmt(r.payment)+' + '+fmt(r.change)+' + '+fmt(r.fee)+' = '+fmt(total)+' sat。手数料は出力ではなく差額です。';
 // 同じ入力合計を分母として内訳を比例表示する。手数料を出力とは数えない。
 for(const [key,value] of [['pay',r.payment],['change',r.change],['fee',r.fee]]){
   $(key+'-bar').style.width=(value/total*100)+'%';$(key+'-value').textContent=fmt(value)+' sat';
 }
 $('breakdown').hidden=false;
});
$('reset').addEventListener('click',()=>{$('choice').value='0';paint()});paint();
