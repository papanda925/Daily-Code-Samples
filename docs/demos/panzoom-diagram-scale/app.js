// 操作結果を文字でも表示する。入力は外部に送らない。
function out(value){document.querySelector("#out").textContent=value;}
try{(function(){const el=document.querySelector("#map"),pz=Panzoom(el,{minScale:1,maxScale:4});const show=()=>out("倍率 "+pz.getScale().toFixed(2));el.addEventListener("panzoomchange",show);document.querySelector("#plus").onclick=()=>{pz.zoomIn();show();};document.querySelector("#minus").onclick=()=>{pz.zoomOut();show();};document.querySelector("#reset").onclick=()=>{pz.reset();show();};show();})();}catch(error){out("読み込み・実行エラー："+error.message);console.error(error);}
