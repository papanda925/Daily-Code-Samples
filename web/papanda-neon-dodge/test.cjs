"use strict";
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../../docs/demos/papanda-neon-dodge/index.html'),'utf8'),code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
let n=0;function eq(a,b){assert.deepEqual(a,b);n++}function ok(a){assert.ok(a);n++}
function el(){const cl=new Set();return{attributes:{},dataset:{},events:{},disabled:false,hidden:false,open:false,textContent:'',style:{},classList:{toggle(k,b){if(b)cl.add(k);else cl.delete(k)},contains:k=>cl.has(k)},addEventListener(k,f){this.events[k]=f},setAttribute(k,v){this.attributes[k]=v},removeAttribute(k){delete this.attributes[k]},focus(){},setPointerCapture(){},getContext(){return {fillRect(){},beginPath(){},arc(){},fill(){}}}}}
const els=new Map(),E=k=>{if(!els.has(k))els.set(k,el());return els.get(k)};
const doc={hidden:false,events:{},getElementById:E,querySelector:k=>E(k.replace(/^#/,'')),addEventListener(k,f){this.events[k]=f}};
const win={events:{},addEventListener(k,f){this.events[k]=f}};
let frame=0,now=0;
const ctx={document:doc,window:win,requestAnimationFrame:()=>++frame,cancelAnimationFrame:()=>{},performance:{now:()=>now}};
const buttons=[-1,1].map(dir=>({...el(),dataset:{dir:String(dir)}}));doc.querySelectorAll=()=>buttons;vm.runInNewContext(code+'\n;globalThis.state=()=>({phase,lane,elapsed,held:held.size});globalThis.setTime=v=>{elapsed=v;prev=null};globalThis.tickNow=tick;',ctx);
const S=()=>JSON.parse(JSON.stringify(ctx.state()));E('start').events.click();eq(S().lane,1);eq(S().phase,'play');const event=(key,repeat=false)=>({key,repeat,preventDefault(){}});win.events.keydown(event('ArrowLeft'));eq(S().lane,0);eq(S().held,1);ok(E('input').textContent.includes('左'));win.events.keydown(event('ArrowLeft',true));eq(S().lane,0);win.events.keyup(event('ArrowLeft'));eq(S().held,0);buttons[1].events.pointerdown({button:0,pointerId:7});eq(S().lane,1);buttons[1].events.pointercancel({pointerId:7});eq(S().held,0);ctx.setTime(3);ctx.tickNow(100);eq(S().phase,'end');ok(E('status').textContent.includes('光に触れ'));E('start').events.click();eq(S().elapsed,0);eq(S().lane,1);doc.hidden=true;doc.events.visibilitychange();ok(E('status').textContent.includes('休止'));doc.hidden=false;doc.events.visibilitychange();ok(E('status').textContent.includes('再開'));ctx.setTime(30);ctx.tickNow(200);eq(S().phase,'end');ok(E('status').textContent.includes('クリア'));
console.log(n+' checks passed');
