import {compare} from './model.mjs';
const $=id=>document.getElementById(id),show=x=>x===null?'不明':x;
const reasons=["同じ正解。二つのルールとも当たるので位置への依存はまだ分かりません。","行順だけ変更。店名は同じなのに位置ルールだけレジ名を返します。","店名がないので不明が正解。別の項目を店名とみなさない。","店名候補が二つ。選ぶ条件がないので不明が正解。"];
function paint(){
 const i=Number($('case').value),r=compare(i);
 $('receipt').textContent=r.raw;$('answer').textContent='正解：'+show(r.expected);$('reason').textContent=reasons[i];
 for(const k of ['position','label']){const ok=r[k]===r.expected;$(k).textContent=show(r[k])+'｜'+(ok?'正解':'不正解');$(k).dataset.kind=ok?'correct':'review';}
}
const a=compare(0),b=compare(1);
for(const [key,row] of [['a',a],['b',b]]){
 $('pair-'+key).textContent=row.raw;
 $('pair-'+key+'-result').textContent='位置：'+show(row.position)+'／ラベル：'+show(row.label);
}
$('pair-answer').textContent='両方の正解：'+show(a.expected)+'。入れ替えたのは行順だけ。';
$('case').addEventListener('change',paint);paint();
