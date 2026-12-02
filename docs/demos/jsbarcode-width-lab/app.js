// 操作結果を文字でも表示する。入力は外部に送らない。
function out(value){document.querySelector("#out").textContent=value;}
try{(function(){const v=document.querySelector("#v"),svg=document.querySelector("#barcode");function render(){JsBarcode(svg,"DEMO-001",{format:"CODE128",width:Number(v.value),height:65,displayValue:true,margin:10});out("線幅設定 "+v.value+" / SVG幅 "+svg.getAttribute("width"));}v.oninput=render;render();})();}catch(error){out("読み込み・実行エラー："+error.message);console.error(error);}
