"use strict";
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../../docs/demos/papanda-flowing-label/index.html'),'utf8'),code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
let n=0;function eq(a,b){assert.deepEqual(a,b);n++}function ok(a){assert.ok(a);n++}
function el(){const cl=new Set();return{children:[],attributes:{},dataset:{},events:{},disabled:false,hidden:false,textContent:'',value:'1000',style:{},classList:{toggle(k,b){if(b)cl.add(k);else cl.delete(k)},contains:k=>cl.has(k)},addEventListener(k,f){this.events[k]=f},setAttribute(k,v){this.attributes[k]=v},replaceChildren(...xs){this.children=xs},contains(){return true},focus(){}}}
const els=new Map(),E=k=>{if(!els.has(k))els.set(k,el());return els.get(k)};
const doc={hidden:false,events:{},getElementById:E,createElement:el,addEventListener(k,f){this.events[k]=f}};
const win={events:{},addEventListener(k,f){this.events[k]=f}};
let seq=0,now=0,frames=new Map();const ctx={document:doc,window:win,requestAnimationFrame:f=>{frames.set(++seq,f);return seq;},cancelAnimationFrame:id=>frames.delete(id),performance:{now:()=>now}};
function advance(t){now=t;const jobs=[...frames.values()];frames.clear();for(const job of jobs)job(now)}
vm.runInNewContext(code,ctx);E('start').events.click();eq(E('label').textContent,'★ 星');eq(E('choice').textContent,'箱の状態：選択受付中');E('box').events.click();eq(E('score').textContent,'1');eq(E('history').children.length,1);E('box').events.click();eq(E('history').children.length,1);advance(3000);eq(E('label').textContent,'● 丸');advance(6000);eq(E('score').textContent,'2');ok(E('history').children[1].textContent.includes('見送り／○'));advance(9000);ok(E('history').children[2].textContent.includes('見送り／×'));E('box').events.click();ok(E('history').children[3].textContent.includes('選択／×'));advance(12000);E('box').events.click();advance(15000);eq(E('score').textContent,'3');eq(E('history').children.length,5);ok(E('result').textContent.includes('終了'));E('start').events.click();eq(E('history').children.length,0);eq(E('score').textContent,'0');
console.log(n+' checks passed');
