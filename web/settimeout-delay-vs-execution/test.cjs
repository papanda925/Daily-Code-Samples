"use strict";
const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict"),path=require("node:path");
const f=process.argv[2]||path.join(__dirname,"../../docs/demos/settimeout-delay-vs-execution/index.html"),html=fs.readFileSync(f,"utf8"),code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
let n=0;function eq(a,b){assert.deepEqual(a,b);n++}function ok(a){assert.ok(a);n++}
function el(){const classes=new Set();return {value:"standard",checked:false,style:{},events:{},attributes:{},textContent:"",disabled:false,src:"",classList:{toggle(k,b){if(b)classes.add(k);else classes.delete(k)},contains(k){return classes.has(k)}},addEventListener(k,f){this.events[k]=f},setAttribute(k,v){this.attributes[k]=v}}}
const els=new Map();function E(k){if(!els.has(k))els.set(k,el());return els.get(k)}
const doc={getElementById:E,querySelector:k=>E(k.replace(/^#/,''))};
const btn=[0,2000,4000].map(work=>({...el(),dataset:{work:String(work)}}));doc.querySelectorAll=()=>btn;
let clock=0,queue=[];const ctx={document:doc,performance:{now:()=>clock++},window:{setTimeout(fn,delay){queue.push({fn,due:clock+delay});}}};
vm.runInNewContext(code,ctx);
const results=[];
for(const b of btn){b.events.click();eq(btn.every(x=>x.disabled),true);eq(queue.length,1);const job=queue.shift();clock=Math.max(clock,job.due);job.fn();eq(btn.every(x=>!x.disabled),true);const work=b.dataset.work,measured=Number(E('elapsed'+work).textContent);ok(measured>=3000);eq(Number(E('delta'+work).textContent),measured-3000);results.push(measured);}
ok(results[0]<3010);ok(results[1]<3010);ok(results[2]>=4000);ok(html.includes('data-work="2000"'));const count=queue.length;btn[0].dataset.work='999999';btn[0].events.click();eq(queue.length,count);
console.log(n+" checks passed");
