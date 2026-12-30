"use strict";
const W=24,H=16;
const palette=[{r:225,g:242,b:237,a:255},{r:30,g:80,b:85,a:255},{r:250,g:198,b:89,a:255}];
function specimen(big=false){
 const data=new Uint8ClampedArray(W*H*4);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const dot=((x===2||x===21)&&(y===2||y===13))||(big&&x>=2&&x<4&&y>=2&&y<4);
   const sign=x>=5&&x<19&&y>=4&&y<12;
   const stripe=x>=8&&x<15&&y>=6&&y<8;
   const c=stripe?palette[2]:sign||dot?palette[1]:palette[0];
   data.set([c.r,c.g,c.b,c.a],4*(y*W+x));
 }
 return {data,width:W,height:H};
}
function trace(tracer,source,omit){
 const svg=tracer.imagedataToSVG(source,{pathomit:omit,colorsampling:0,colorquantcycles:1,pal:palette.map(c=>({...c})),blurradius:0,ltres:1,qtres:1,scale:10,viewbox:true});
 return {svg,paths:(svg.match(/<path\b/g)||[]).length};
}
if(typeof document!=="undefined"){
 const $=id=>document.getElementById(id), button=$("toggle"), status=$("status"), raster=$("bitmap"), result=$("result"),marker=$("marker");
 const ctx=raster.getContext("2d");
 if(ctx){
   const frame=ctx.createImageData(W,H);
   let source=specimen();frame.data.set(source.data);ctx.putImageData(frame,0,0);
   if(typeof globalThis.ImageTracer?.imagedataToSVG==="function"){
     function render(clean){
       const omit=clean?8:0;
       const loop=trace(ImageTracer,source,omit);
       result.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(loop.svg);
       result.hidden=false;
       status.textContent=`pathomit=${omit} ／ SVGのpath要素：${loop.paths}個。選択中の原画を変換しています。`;
       button.setAttribute("aria-pressed",String(clean));
       button.textContent=clean?"短い輪郭を残す":"短い輪郭を省く";
       $("reason").textContent=clean?"短い点列の輪郭を省きました。四すみの点が必要なら残す設定と比べます。":"短い輪郭も残しました。四すみの点と札の主な形を確認できます。";
     }
     render(false);button.hidden=false;marker.disabled=false;
     marker.addEventListener("change",()=>{source=specimen(marker.checked);frame.data.set(source.data);ctx.putImageData(frame,0,0);$("source-state").textContent=marker.checked?"原画：左上を2×2画素、他は1画素。":"原画：四つの点が各1画素。";render(button.getAttribute("aria-pressed")==="true")});
     button.addEventListener("click",()=>render(button.getAttribute("aria-pressed")!=="true"));
   }else {status.textContent="同梱のImageTracerJSを読み込めなかったため、元の画素だけを表示します。";$("reason").textContent="SVGの比較は未実施です。";}
 }
}
