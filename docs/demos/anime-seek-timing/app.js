// 操作結果を文字でも表示する。入力は外部に送らない。
function out(value){document.querySelector("#out").textContent=value;}
try{(function(){const v=document.querySelector("#v");const a=anime({targets:"#a",translateX:200,duration:1000,easing:"linear",autoplay:false}),b=anime({targets:"#b",translateX:200,duration:1000,easing:"easeInQuad",autoplay:false});function render(){const ms=Number(v.value)*10;a.seek(ms);b.seek(ms);out(ms+" ms / 等速 "+(ms/5).toFixed(1)+" px / 加速 "+(200*(ms/1000)**2).toFixed(1)+" px（計算値）");}v.oninput=render;render();})();}catch(error){out("読み込み・実行エラー："+error.message);console.error(error);}
