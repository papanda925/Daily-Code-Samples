// 状態を文字で表示する。教材は入力データを外部へ送信しない。
function out(value){document.querySelector("#out").textContent=value;}
try{(async function(){const v=document.querySelector("#v"),go=document.querySelector("#go");go.disabled=true;try{await tf.setBackend("cpu");await tf.ready();function draw(){const w=Number(v.value),a=tf.tidy(()=>tf.tensor2d([[1,2],[3,4]]).matMul(tf.tensor2d([[1],[w]])).arraySync());out("重み "+w+" / 結果 "+JSON.stringify(a));}go.onclick=draw;go.disabled=false;draw();}catch(e){out("初期化失敗："+e.message);}})();}catch(e){out("読み込み・実行エラー："+e.message);console.error(e);}
