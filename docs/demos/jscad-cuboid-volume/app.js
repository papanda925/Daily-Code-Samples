import modeling from "https://cdn.jsdelivr.net/npm/@jscad/modeling@2.12.6/+esm";
// 状態を文字で表示する。教材は個人情報や外部ファイルを取得しない。
function out(value){document.querySelector("#out").textContent=value;}
try{(function(){const v=document.querySelector("#v"),box=document.querySelector("#box");function draw(){const w=Number(v.value),shape=modeling.primitives.cuboid({size:[w,2,3]}),volume=modeling.measurements.measureVolume(shape),right=40+w*25;box.setAttribute("d",`M40 140 L${right} 140 L${right} 65 L40 65 Z M40 65 L70 35 L${right+30} 35 L${right} 65 M${right+30} 35 L${right+30} 110 L${right} 140`);out("幅 "+w+" × 2 × 3 / 体積 "+volume.toFixed(2));}v.oninput=draw;draw();})();}catch(e){out("読み込み・実行エラー："+e.message);console.error(e);}
