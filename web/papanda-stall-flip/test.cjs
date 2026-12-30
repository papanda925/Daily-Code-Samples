"use strict";
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../../docs/demos/papanda-stall-flip/index.html'),'utf8'),code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
let n=0;function eq(a,b){assert.deepEqual(a,b);n++}function ok(a){assert.ok(a);n++}
function el(){const cl=new Set();return{children:[],attributes:{},dataset:{},events:{},disabled:false,hidden:false,textContent:'',value:'1000',style:{},classList:{toggle(k,b){if(b)cl.add(k);else cl.delete(k)},contains:k=>cl.has(k)},addEventListener(k,f){this.events[k]=f},setAttribute(k,v){this.attributes[k]=v},replaceChildren(...xs){this.children=xs},contains(){return true},focus(){}}}
const els=new Map(),E=k=>{if(!els.has(k))els.set(k,el());return els.get(k)};
const doc={hidden:false,events:{},getElementById:E,createElement:el,addEventListener(k,f){this.events[k]=f}};
const win={events:{},addEventListener(k,f){this.events[k]=f}};
let seq=0,now=0,frames=new Map();const ctx={document:doc,window:win,requestAnimationFrame:f=>{frames.set(++seq,f);return seq;},cancelAnimationFrame:id=>frames.delete(id),performance:{now:()=>now}};
function advance(t){now=t;const jobs=[...frames.values()];frames.clear();for(const job of jobs)job(now)}
vm.runInNewContext(code,ctx);ok(E('boundaries').textContent.includes('44 → まだ早い'));ok(E('boundaries').textContent.includes('45 → ちょうどいい'));ok(E('boundaries').textContent.includes('65 → ちょうどいい'));ok(E('boundaries').textContent.includes('66 → 焼きすぎ'));E('play').events.click();advance(1890);eq(E('value').textContent,45);ok(E('range').textContent.includes('成功範囲'));E('play').events.click();ok(E('result').textContent.includes('ちょうどいい'));eq(E('cake').classList.contains('flipped'),true);E('play').events.click();advance(1890+4200);ok(E('result').textContent.includes('時間切れ'));eq(E('cake').classList.contains('flipped'),false);E('play').events.click();doc.hidden=true;doc.events.visibilitychange();ok(E('result').textContent.includes('中断'));
console.log(n+' checks passed');
