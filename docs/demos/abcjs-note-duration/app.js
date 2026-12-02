// 状態を文字で表示する。教材は入力データを外部へ送信しない。
function out(value){document.querySelector("#out").textContent=value;}
try{(function(){const v=document.querySelector("#v");function draw(){const abc="X:1\nT:Demo\nM:4/4\nL:1/4\nK:C\n"+(v.value==="1"?"C D E F|":"C2 D2|");document.querySelector("#abc").textContent=abc;ABCJS.renderAbc("score",abc,{responsive:"resize"});out(v.value==="1"?"四分音符4個":"二分音符2個");}v.onchange=draw;draw();})();}catch(e){out("読み込み・実行エラー："+e.message);console.error(e);}
