"use strict";
const W=48,H=32;
const originalColors=[[30,105,110],[220,154,56],[150,53,69],[109,80,163]];
function pixels(which){
 const data=new Uint8ClampedArray(W*H*4);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   let idx=x<28?(which===1?1:0):y<20?(which===1?0:1):y<29?2:3;
   // CはAの画素の2点を交換するだけ。各色の面積を変えない。
   if(which===2&&x===0&&y===0)idx=1;
   if(which===2&&x===28&&y===0)idx=0;
   data.set([...originalColors[idx],255],4*(y*W+x));
 }
 return data;
}
function distribution(data){const counts=originalColors.map(()=>0);for(let i=0;i<data.length;i+=4){const idx=originalColors.findIndex(c=>c.every((v,j)=>v===data[i+j]));if(idx>=0)counts[idx]++}return counts;}
const rgb=c=>`rgb(${c.join(", ")})`;
const hex=c=>"#"+c.map(n=>n.toString(16).padStart(2,"0")).join("").toUpperCase();
function analyze(engine,img,n){
 const main=engine.getColor(img,1);
 const palette=engine.getPalette(img,n,1);
 if(!Array.isArray(main)||main.length!==3||!Array.isArray(palette)||!palette.length)throw Error("色候補を作れません");
 return {main,palette};
}
if(typeof document!=="undefined"){
 const $=id=>document.getElementById(id);
 const image=$("sample"),status=$("status"),palette=$("palette");
 const buttons=[...$("controls").querySelectorAll("button")];
 const n=$("amount");
 let which=0,busy=false;
 function chip(color,extra=""){
   const item=document.createElement("li"),square=document.createElement("span");
   square.className="swatch";square.style.backgroundColor=rgb(color);square.setAttribute("aria-hidden","true");
   item.append(square,hex(color)+extra);return item;
 }
 $("source-colors").replaceChildren(...originalColors.map(chip));
 if(typeof globalThis.ColorThief==="function"){
   const engine=new globalThis.ColorThief();
   async function render(next){
     if(busy)return;
     busy=true;which=next;
     for(const button of buttons){
       button.disabled=true;
       button.setAttribute("aria-pressed",String(Number(button.dataset.sample)===which));
     }
     n.disabled=true;status.textContent="色候補を抽出しています。";
     try{
       const canvas=document.createElement("canvas");
       canvas.width=W;canvas.height=H;
       const ctx=canvas.getContext("2d"),frame=ctx.createImageData(W,H);
       const source=pixels(which),counts=distribution(source);frame.data.set(source);ctx.putImageData(frame,0,0);
       $("source-colors").replaceChildren(...originalColors.map((color,i)=>chip(color, "： "+counts[i]+"画素")));
       const biggest=counts.indexOf(Math.max(...counts));$("most-used").textContent="面積最大の色："+hex(originalColors[biggest])+"（"+counts[biggest]+"画素）。代表色は別に確認。";
       await new Promise((resolve,reject)=>{
         image.onload=resolve;image.onerror=reject;
         image.src=canvas.toDataURL("image/png");
       });
       const result=analyze(engine,image,Number(n.value));
       $("main-color").replaceChildren(chip(result.main));
       palette.replaceChildren(...result.palette.map(chip));
       status.textContent=`見本${["A","B","C"][which]}：パレットの指定数 ${n.value}、結果 ${result.palette.length} 色。元画像で使った色は4種類です。`;
     }catch{
       palette.replaceChildren();$("main-color").replaceChildren();
       status.textContent="色候補を表示できませんでした。入力画像や外部通信は使用していません。";
     }finally{
       image.onload=null;image.onerror=null;busy=false;n.disabled=false;
       for(const button of buttons)button.disabled=false;
     }
   }
   $("controls").hidden=false;
   for(const button of buttons)button.addEventListener("click",()=>render(Number(button.dataset.sample)));
   n.addEventListener("change",()=>render(which));
   render(0);
 }
}
