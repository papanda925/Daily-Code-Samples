// 画面の表示と内部状態を区別するため、操作結果を文字でも表示する。
function out(value){document.querySelector("#out").textContent=value;}
try{(function(){const v=document.querySelector("#v"),box=document.querySelector("#box");function draw(){const lat=Number(v.value),ring=[[0,lat],[1,lat],[1,lat+1],[0,lat+1],[0,lat]];const a=turf.area(turf.polygon([ring]));box.setAttribute("y",75-lat);out("緯度 "+lat+"〜"+(lat+1)+"度 / "+(a/1e6).toFixed(2)+" km²");}v.onchange=draw;draw();})();}catch(error){out("読み込み・実行エラー："+error.message);console.error(error);}
