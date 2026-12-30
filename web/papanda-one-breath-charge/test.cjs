"use strict";
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path'),file=process.argv[2]||path.join(__dirname,'../../docs/demos/papanda-one-breath-charge/index.html');
const html=fs.readFileSync(file,'utf8'),code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
function element(){return{children:[],style:{},events:{},textContent:'',disabled:true,value:0,className:'',append(x){this.children.push(x)},replaceChildren(...xs){this.children=xs},addEventListener(n,f){this.events[n]=f},setAttribute(){},setPointerCapture(){}}}
const elements=new Map();function E(id){if(!elements.has(id))elements.set(id,element());return elements.get(id);}
const doc={hidden:false,events:{},getElementById:E,createElement:element,addEventListener(n,f){this.events[n]=f}};
const win={events:{},addEventListener(n,f){this.events[n]=f}};
let now=0;const c={document:doc,window:win,performance:{now:()=>now},requestAnimationFrame:()=>{}};
vm.createContext(c);vm.runInContext(code+'\n;globalThis.readState=()=>JSON.parse(JSON.stringify(state));globalThis.readActions=()=>actions;globalThis.evaluate=(s,a)=>step(s,a,0);globalThis.update=()=>frame();',c);
const S=()=>JSON.parse(JSON.stringify(c.readState())),reset=()=>E('start').events.click(),press=n=>{if(!E('key'+n).disabled)E('key'+n).events.click()};
const status=()=>E('status').textContent,inspector=()=>E('inspector').textContent;
let n=0;function check(a,b){assert.deepEqual(a,b);n++}
check(E('hold').disabled,true);reset();check(E('hold').disabled,false);const init=JSON.stringify(S());
const b=E('hold');const event={button:0,pointerId:1,preventDefault(){}};b.events.pointerdown(event);check(S().down,0);now+=1000;b.events.pointerup(event);check(S().ms,1000);check(status(),'充電成功');reset();b.events.pointerdown(event);now+=1500;b.events.pointerup(event);check(status(),'充電成功');reset();b.events.pointerdown(event);now+=999;b.events.pointerup(event);check(status(),'短すぎる');reset();b.events.pointerdown(event);now+=1501;b.events.pointerup(event);check(status(),'長すぎる');reset();b.events.pointerdown(event);b.events.pointercancel(event);check(S().down,null);check(S().end,false);check(status().includes('取り消し'),true);b.events.pointerdown(event);now+=1100;b.events.pointerup(event);check(status(),'充電成功');
check(E('hold').disabled,true);reset();check(JSON.stringify(S()),init);check(E('hold').disabled,false);
check(html.includes('遊び方'),true);check(html.includes('id="inspector"'),true);
console.log(n+' checks passed');
