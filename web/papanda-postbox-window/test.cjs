"use strict";
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../../docs/demos/papanda-postbox-window/index.html'),'utf8'),code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
let n=0;function eq(a,b){assert.deepEqual(a,b);n++}function ok(a){assert.ok(a);n++}
function el(){const cl=new Set();return{children:[],attributes:{},dataset:{},events:{},disabled:false,hidden:false,textContent:'',value:'1000',style:{},classList:{toggle(k,b){if(b)cl.add(k);else cl.delete(k)},contains:k=>cl.has(k)},addEventListener(k,f){this.events[k]=f},setAttribute(k,v){this.attributes[k]=v},replaceChildren(...xs){this.children=xs},contains(){return true},focus(){}}}
const els=new Map(),E=k=>{if(!els.has(k))els.set(k,el());return els.get(k)};
const doc={hidden:false,events:{},getElementById:E,createElement:el,addEventListener(k,f){this.events[k]=f}};
const win={events:{},addEventListener(k,f){this.events[k]=f}};
let seq=0,now=0,frames=new Map();const ctx={document:doc,window:win,requestAnimationFrame:f=>{frames.set(++seq,f);return seq;},cancelAnimationFrame:id=>frames.delete(id),performance:{now:()=>now}};
function advance(t){now=t;const jobs=[...frames.values()];frames.clear();for(const job of jobs)job(now)}
vm.runInNewContext(code,ctx);E('start').events.click();eq(E('gate').textContent,'閉じています');advance(1000);eq(E('gate').textContent,'受付中');eq(E('window-now').textContent,'受付範囲：1000 ms以上、2000 ms未満');E('post').events.click();ok(E('result').textContent.includes('投函成功'));E('start').events.click();advance(3000);eq(E('gate').textContent,'閉じています');E('post').events.click();ok(E('result').textContent.includes('失敗'));E('width').value='500';E('start').events.click();eq(E('window-now').textContent,'受付範囲：1000 ms以上、1500 ms未満');advance(4499);eq(E('gate').textContent,'受付中');advance(4500);eq(E('gate').textContent,'閉じています');E('post').events.click();ok(E('result').textContent.includes('失敗'));E('start').events.click();advance(16500);ok(E('result').textContent.includes('時間切れ'));
console.log(n+' checks passed');
