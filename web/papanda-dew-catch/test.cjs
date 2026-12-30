"use strict";
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../../docs/demos/papanda-dew-catch/index.html'),'utf8'),code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
let n=0;function eq(a,b){assert.deepEqual(a,b);n++}function ok(a){assert.ok(a);n++}
function el(){const cl=new Set();return{attributes:{},dataset:{},events:{},disabled:false,hidden:false,open:false,textContent:'',style:{},classList:{toggle(k,b){if(b)cl.add(k);else cl.delete(k)},contains:k=>cl.has(k)},addEventListener(k,f){this.events[k]=f},setAttribute(k,v){this.attributes[k]=v},removeAttribute(k){delete this.attributes[k]},focus(){},setPointerCapture(){},getContext(){return {fillRect(){},beginPath(){},arc(){},fill(){}}}}}
const els=new Map(),E=k=>{if(!els.has(k))els.set(k,el());return els.get(k)};
const doc={hidden:false,events:{},getElementById:E,querySelector:k=>E(k.replace(/^#/,'')),addEventListener(k,f){this.events[k]=f}};
const win={events:{},addEventListener(k,f){this.events[k]=f}};
let frame=0,now=0;
const ctx={document:doc,window:win,requestAnimationFrame:()=>++frame,cancelAnimationFrame:()=>{},performance:{now:()=>now}};
vm.runInNewContext(code+'\n;globalThis.state=()=>({combo,best,total,index,time,playing,judged});globalThis.setTime=v=>{time=v;prev=null};globalThis.tickNow=tick;',ctx);const S=()=>JSON.parse(JSON.stringify(ctx.state()));E('start').events.click();eq(S().combo,0);eq(E('drop-number').textContent,'雫：1 / 6');ctx.setTime(1.65*.80);E('catch').events.click();eq(S().combo,1);eq(S().total,1);eq(S().best,1);E('catch').events.click();eq(S().total,1);ctx.setTime(2.35);ctx.tickNow(100);eq(S().index,1);ctx.setTime(1.65*.82);E('catch').events.click();eq(S().combo,2);eq(S().best,2);eq(S().total,2);ctx.setTime(2.35);ctx.tickNow(100);E('catch').events.click();eq(S().combo,0);eq(S().best,2);eq(S().total,2);eq(E('best').textContent,'2');eq(E('total').textContent,'2');for(let i=0;i<4;i++){ctx.setTime(2.35);ctx.tickNow(100)}eq(S().playing,false);E('start').events.click();eq(S().total,0);eq(S().best,0);
console.log(n+' checks passed');
