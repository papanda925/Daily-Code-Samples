"use strict";
const W=48,H=32;
const originalColors=[[30,105,110],[220,154,56],[150,53,69],[109,80,163]];
function pixels(which){
 const data=new Uint8ClampedArray(W*H*4);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const idx=x<28?(which===0?0:1):y<20?(which===0?1:0):y<29?2:3;
   data.set([...originalColors[idx],255],4*(y*W+x));
 }
 return data;
}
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
 function chip(color){
   const item=document.createElement("li"),square=document.createElement("span");
   square.className="swatch";square.style.backgroundColor=rgb(color);square.setAttribute("aria-hidden","true");
   item.append(square,hex(color));return item;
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
       frame.data.set(pixels(which));ctx.putImageData(frame,0,0);
       await new Promise((resolve,reject)=>{
         image.onload=resolve;image.onerror=reject;
         image.src=canvas.toDataURL("image/png");
       });
       const result=analyze(engine,image,Number(n.value));
       $("main-color").replaceChildren(chip(result.main));
       palette.replaceChildren(...result.palette.map(chip));
       status.textContent=`見本${which===0?"A":"B"}：パレットの指定数 ${n.value}、結果 ${result.palette.length} 色。元画像で使った色は4種類です。`;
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
