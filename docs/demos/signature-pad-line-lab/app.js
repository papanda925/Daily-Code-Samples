// 操作結果を文字でも表示する。入力は外部に送らない。
function out(value){document.querySelector("#out").textContent=value;}
try{(function(){const pad=new SignaturePad(document.querySelector("#c")),img=document.querySelector("#preview");document.querySelector("#png").onclick=()=>{if(pad.isEmpty()){out("先に架空の線を描いてください");return;}img.src=pad.toDataURL("image/png");img.hidden=false;out("PNGプレビューを生成（送信なし）");};document.querySelector("#clear").onclick=()=>{pad.clear();img.removeAttribute("src");img.hidden=true;out("消去しました");};})();}catch(error){out("読み込み・実行エラー："+error.message);console.error(error);}
