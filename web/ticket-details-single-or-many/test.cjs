"use strict";
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../../docs/demos/ticket-details-single-or-many/index.html'),'utf8'),code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
let n=0;function eq(a,b){assert.deepEqual(a,b);n++}function ok(a){assert.ok(a);n++}
function el(){const cl=new Set();return{attributes:{},dataset:{},events:{},disabled:false,hidden:false,open:false,textContent:'',style:{},classList:{toggle(k,b){if(b)cl.add(k);else cl.delete(k)},contains:k=>cl.has(k)},addEventListener(k,f){this.events[k]=f},setAttribute(k,v){this.attributes[k]=v},removeAttribute(k){delete this.attributes[k]},focus(){},setPointerCapture(){},getContext(){return {fillRect(){},beginPath(){},arc(){},fill(){}}}}}
const els=new Map(),E=k=>{if(!els.has(k))els.set(k,el());return els.get(k)};
const doc={hidden:false,events:{},getElementById:E,querySelector:k=>E(k.replace(/^#/,'')),addEventListener(k,f){this.events[k]=f}};
const win={events:{},addEventListener(k,f){this.events[k]=f}};
let frame=0,now=0;
const ctx={document:doc,window:win,requestAnimationFrame:()=>++frame,cancelAnimationFrame:()=>{},performance:{now:()=>now}};
vm.runInNewContext(code,ctx);eq(E('first').attributes.name,'tickets');eq(E('second').attributes.name,'tickets');E('many').onclick();eq(E('first').attributes.name,undefined);eq(E('second').attributes.name,undefined);E('first').open=E('second').open=true;E('first').events.toggle();ok(E('result').textContent.includes('2枚（公演A・公演B）'));E('group').onclick();eq(E('first').open,true);eq(E('second').open,false);eq(E('second').attributes.name,'tickets');ok(E('result').textContent.includes('1枚'));E('reset').onclick();eq(E('first').open,false);eq(E('second').open,false);ok(E('result').textContent.includes('0枚'));
console.log(n+' checks passed');
