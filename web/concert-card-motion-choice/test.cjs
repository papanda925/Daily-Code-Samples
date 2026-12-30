"use strict";
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../../docs/demos/concert-card-motion-choice/index.html'),'utf8'),code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
let n=0;function eq(a,b){assert.deepEqual(a,b);n++}function ok(a){assert.ok(a);n++}
function el(){const cl=new Set();return{attributes:{},dataset:{},events:{},disabled:false,hidden:false,open:false,textContent:'',style:{},classList:{toggle(k,b){if(b)cl.add(k);else cl.delete(k)},contains:k=>cl.has(k)},addEventListener(k,f){this.events[k]=f},setAttribute(k,v){this.attributes[k]=v},removeAttribute(k){delete this.attributes[k]},focus(){},setPointerCapture(){},getContext(){return {fillRect(){},beginPath(){},arc(){},fill(){}}}}}
const els=new Map(),E=k=>{if(!els.has(k))els.set(k,el());return els.get(k)};
const doc={hidden:false,events:{},getElementById:E,querySelector:k=>E(k.replace(/^#/,'')),addEventListener(k,f){this.events[k]=f}};
const win={events:{},addEventListener(k,f){this.events[k]=f}};
let frame=0,now=0;
const ctx={document:doc,window:win,requestAnimationFrame:()=>++frame,cancelAnimationFrame:()=>{},performance:{now:()=>now}};
const system={matches:false,events:{},addEventListener(k,f){this.events[k]=f}};win.matchMedia=()=>system;vm.runInNewContext(code,ctx);eq(E('flyer').hidden,true);eq(E('scene').classList.contains('reduced'),false);E('show').onclick();eq(E('flyer').hidden,false);eq(E('show').attributes['aria-expanded'],'true');E('reduce').onclick();eq(E('scene').classList.contains('reduced'),true);ok(E('settings').textContent.includes('ページ設定：減らす'));E('reduce').onclick();eq(E('scene').classList.contains('reduced'),false);system.matches=true;system.events.change();eq(E('scene').classList.contains('reduced'),true);ok(E('settings').textContent.includes('端末設定：動きを減らす'));E('show').onclick();eq(E('flyer').hidden,true);E('show').onclick();eq(E('flyer').hidden,false);ok(html.includes('@media(prefers-reduced-motion:reduce)'));
console.log(n+' checks passed');
