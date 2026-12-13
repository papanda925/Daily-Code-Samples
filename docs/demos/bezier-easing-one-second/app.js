import bezier from "./vendor/bezier-easing.mjs";
const curves=[["一定", x=>x],["後半で速く", bezier(.42,0,1,1)],["前半で速く",bezier(0,0,.58,1)]];
export function values(t){return curves.map(([,fn])=>fn(t));}
if(typeof document!=="undefined"){
 const $=id=>document.getElementById(id);
 const slider=$("elapsed"), motion=$("motion"), play=$("play"), state=$("state");
 const pref=matchMedia("(prefers-reduced-motion: reduce)");
 const ns="http://www.w3.org/2000/svg";
 const colors=["#334155","#00586a","#9e3518"];
 curves.forEach(([label,fn],i)=>{
   const shape=document.createElementNS(ns,"polyline");
   shape.setAttribute("points",Array.from({length:101},(_,n)=>`${32+2.4*n},${150-116*fn(n/100)}`).join(" "));
   shape.setAttribute("fill","none");shape.setAttribute("stroke",colors[i]);shape.setAttribute("stroke-width","3");
   shape.setAttribute("stroke-dasharray",["2 5","10 4","none"][i]);
   $("graph").append(shape);
 });
 let frame=null, running=false;
 function render(ms){
   ms=Math.round(ms);slider.value=String(ms);
   $("time").textContent=`${Math.round(ms)} ms / 1000 ms`;
   $("cursor").setAttribute("x1",32+.24*ms);$("cursor").setAttribute("x2",32+.24*ms);
   values(ms/1000).forEach((v,i)=>{
     $("v"+i).textContent=`${(100*v).toFixed(1)} %`;
     $("bar"+i).style.inlineSize=`${100*v}%`;
   });
 }
 function stop(message){
   if(frame!==null) cancelAnimationFrame(frame);
   frame=null;running=false;play.textContent="1秒で見る";state.textContent=message;
 }
 slider.addEventListener("input",()=>{stop("つまみの時点を表示中");render(Number(slider.value));});
 function syncMotion(){
   if(!motion.checked||pref.matches)stop(pref.matches?"端末設定に合わせて手動表示のみ":"手動表示のみ");
   play.disabled=!motion.checked||pref.matches;
 }
 motion.addEventListener("change",syncMotion);pref.addEventListener("change",syncMotion);
 play.addEventListener("click",()=>{
   if(running){stop("一時停止");return;}
   if(play.disabled)return;
   const start=performance.now();running=true;play.textContent="停止";state.textContent="再生中";
   render(0);
   const tick=now=>{if(!running)return;const elapsed=Math.min(1000,Math.max(0,now-start));render(elapsed);if(elapsed<1000) frame=requestAnimationFrame(tick);else stop("1000 ms の位置を表示");};
   frame=requestAnimationFrame(tick);
 });
 slider.disabled=false;motion.disabled=false;syncMotion();render(250);
}
