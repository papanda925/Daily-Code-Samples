"use strict";
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../../docs/demos/papanda-signal-reaction/index.html'),'utf8'),code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
let n=0;function eq(a,b){assert.deepEqual(a,b);n++}function ok(a){assert.ok(a);n++}
function el(){const cl=new Set();return{attributes:{},dataset:{},events:{},disabled:false,hidden:false,open:false,textContent:'',style:{},classList:{toggle(k,b){if(b)cl.add(k);else cl.delete(k)},contains:k=>cl.has(k)},addEventListener(k,f){this.events[k]=f},setAttribute(k,v){this.attributes[k]=v},removeAttribute(k){delete this.attributes[k]},focus(){},setPointerCapture(){},getContext(){return {fillRect(){},beginPath(){},arc(){},fill(){}}}}}
const els=new Map(),E=k=>{if(!els.has(k))els.set(k,el());return els.get(k)};
const doc={hidden:false,events:{},getElementById:E,querySelector:k=>E(k.replace(/^#/,'')),addEventListener(k,f){this.events[k]=f}};
const win={events:{},addEventListener(k,f){this.events[k]=f}};
let frame=0,now=0;
const ctx={document:doc,window:win,requestAnimationFrame:()=>++frame,cancelAnimationFrame:()=>{},performance:{now:()=>now}};
let timers=new Map(),seq=0;ctx.setTimeout=(fn,ms)=>{ok(ms>=1500&&ms<=4000);timers.set(++seq,fn);return seq};ctx.clearTimeout=id=>timers.delete(id);ctx.Math=Object.create(Math);ctx.Math.random=()=>0.5;vm.runInNewContext(code,ctx);const tick=()=>{const [id,fn]=timers.entries().next().value;timers.delete(id);fn()};E('action').events.click();eq(E('signal').dataset.state,'wait');E('action').events.click();eq(E('signal').dataset.state,'end');eq(timers.size,0);ok(E('early').textContent.includes('1回'));E('action').events.click();now=2750;tick();eq(E('signal').dataset.state,'go');now=3020;E('action').events.click();ok(E('result').textContent.includes('270 ms'));ok(E('records').textContent.includes('270 ms'));E('action').events.click();doc.hidden=true;doc.events.visibilitychange();eq(timers.size,0);ok(E('early').textContent.includes('2回'));doc.hidden=false;E('clear-history').events.click();eq(E('signal').dataset.state,'idle');eq(E('records').textContent,'有効な計測なし');ok(E('early').textContent.includes('0回'));
console.log(n+' checks passed');
