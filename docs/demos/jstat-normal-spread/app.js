// 操作結果を文字でも表示する。入力は外部に送らない。
function out(value){document.querySelector("#out").textContent=value;}
try{(function(){const v=document.querySelector("#v"),path=document.querySelector("#curve");function render(){const sigma=Number(v.value);const pts=Array.from({length:161},(_,i)=>{const x=-4+i*.05;return (i===0?"M":"L")+(i*2)+" "+(180-200*jStat.normal.pdf(x,0,sigma));});path.setAttribute("d",pts.join(" "));out("標準偏差 "+sigma+" / 中心密度 "+jStat.normal.pdf(0,0,sigma).toFixed(3));}v.oninput=render;render();})();}catch(error){out("読み込み・実行エラー："+error.message);console.error(error);}
