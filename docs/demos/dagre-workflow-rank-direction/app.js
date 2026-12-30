"use strict";
const steps=[
 ["accept","受け付け", "start"],["verify","内容確認",""],["stock","在庫確認",""],
 ["approve","承認",""],["done","完了","end"]
];
const links=[
 ["accept","verify"],["accept","stock"],["verify","approve"],
 ["stock","approve"],["approve","done"]
];
// 工程の関係は固定し、向きと段の間隔だけを変える。
function layoutFlow(api,dir,ranksep=43,nodesep=23){
 const g=new api.graphlib.Graph();
 g.setGraph({rankdir:dir,ranksep,nodesep,marginx:12,marginy:12});
 g.setDefaultEdgeLabel(()=>({}));
 for(const [id,text,kind] of steps)g.setNode(id,{width:104,height:45,text,kind});
 for(const [from,to] of links)g.setEdge(from,to);
 api.layout(g);
 return {
   bounds:{width:g.graph().width,height:g.graph().height},
   nodes:steps.map(([id,text,kind])=>({id,text,kind,...g.node(id)})),
   edges:links.map(([from,to])=>({from,to,points:g.edge(from,to).points}))
 };
}
if(typeof document!=="undefined"){
 const $=id=>document.getElementById(id);
 const svg=$("map"),status=$("status"), controls=$("controls"), sketch=$("visual");
 const api=globalThis.dagre;
 const spacing=$("spacing"),nodeSpacing=$("node-spacing");
 let direction="TB";
 if(api?.graphlib?.Graph&&typeof api.layout==="function"){
   const ns="http://www.w3.org/2000/svg";
   function el(name,attrs){
     const node=document.createElementNS(ns,name);
     for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);
     return node;
   }
   function draw(dir){
     direction=dir;
     // Dagreが返す座標をSVGに描画する。元の矢印リストは変更しない。
     const data=layoutFlow(api,dir,Number(spacing.value),Number(nodeSpacing.value));
     svg.setAttribute("viewBox",`0 0 ${data.bounds.width} ${data.bounds.height}`);
     svg.classList.toggle("wide",dir==="LR");
     for(const button of controls.querySelectorAll("button")){
       button.setAttribute("aria-pressed",String(button.dataset.dir===dir));
     }
     sketch.replaceChildren();
     for(const edge of data.edges){
       sketch.append(el("polyline",{points:edge.points.map(p=>`${p.x},${p.y}`).join(" "),"marker-end":"url(#arrow)",class:"edge"}));
     }
     for(const n of data.nodes){
       const label=el("text",{x:n.x,y:n.y+6});
       label.textContent=n.text;
       sketch.append(el("rect",{x:n.x-n.width/2,y:n.y-n.height/2,width:n.width,height:n.height,rx:8,class:`node ${n.kind}`}),label);
     }
     svg.hidden=false;
     $("coords").textContent=data.nodes.filter(n=>n.id==="verify"||n.id==="stock").map(n=>n.text+"：("+Math.round(n.x)+", "+Math.round(n.y)+")").join(" ／ ");
     status.textContent=(dir==="TB"?"上から下":"左から右")+`に配置しました。工程${data.nodes.length}件、矢印${data.edges.length}本。段の間隔${spacing.value}、箱の間隔${nodeSpacing.value}、座標範囲${Math.round(data.bounds.width)}×${Math.round(data.bounds.height)}。関係は同じです。`;
   }
   for(const button of controls.querySelectorAll("button"))button.addEventListener("click",()=>draw(button.dataset.dir));
   spacing.addEventListener("change",()=>draw(direction));nodeSpacing.addEventListener("change",()=>draw(direction));
   controls.hidden=false;draw("TB");
 }else{
   status.textContent="同梱のDagreを読み込めませんでした。下に作業の関係を文章で表示しています。";
 }
}
