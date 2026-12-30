"use strict";
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path'),file=process.argv[2]||path.join(__dirname,'../../docs/demos/papanda-travel-bag-rotate-pack/index.html');
const html=fs.readFileSync(file,'utf8'),code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
function element(){return{children:[],style:{},events:{},textContent:'',disabled:true,value:0,className:'',append(x){this.children.push(x)},replaceChildren(...xs){this.children=xs},addEventListener(n,f){this.events[n]=f},setAttribute(){}}}
const elements=new Map();function E(id){if(!elements.has(id))elements.set(id,element());return elements.get(id);}
const doc={hidden:false,events:{},getElementById:E,createElement:element,addEventListener(n,f){this.events[n]=f}};
const win={events:{},addEventListener(n,f){this.events[n]=f}};
let now=0;const c={document:doc,window:win,performance:{now:()=>now},requestAnimationFrame:()=>{}};
vm.createContext(c);vm.runInContext(code+'\n;globalThis.readState=()=>JSON.parse(JSON.stringify(state));globalThis.readActions=()=>actions;globalThis.evaluate=(s,a)=>step(s,a);',c);
const S=()=>JSON.parse(JSON.stringify(c.readState())),reset=()=>E('start').events.click(),press=n=>{if(!E('key'+n).disabled)E('key'+n).events.click()};
const status=()=>E('status').textContent,inspector=()=>E('inspector').textContent;
let n=0;function check(a,b){assert.deepEqual(a,b);n++}
check(E('key0').disabled,true);check(inspector(),'スタートを押してください。');reset();check(E('key0').disabled,false);
const init=JSON.stringify(S());win.events.blur();check(E('key0').disabled,true);press(0);check(JSON.stringify(S()),init);now=3000;win.events.focus();check(E('key0').disabled,false);
let prevent=0;doc.events.keydown({key:'1',repeat:true,preventDefault(){prevent++}});check(prevent,0);check(JSON.stringify(S()),init);
for(const a of c.readActions()){const s=S(),old=JSON.stringify(s);c.evaluate(s,a);check(JSON.stringify(s),old)}
check(inspector().includes('置く：可'),true);for(let i=0;i<4;i++)press(4);check(S().rot,0);press(5);check(S().i,1);check(S().used.length,3);check(inspector().includes('重なり'),true);press(5);check(status(),'ほかの小物と重なっている');check(S().i,1);check(S().used.length,3);press(1);press(1);check(inspector().includes('置く：可'),true);press(5);check(S().i,2);check(S().used.length,6);for(let i=0;i<4;i++)press(1);press(5);check(status(),'かばんからはみ出している');check(S().i,2);for(let i=0;i<4;i++)press(3);press(2);press(2);check(inspector().includes('置く：可'),true);press(5);check(S().end,true);check(S().used.length,9);check(new Set(S().used).size,9);check(E('stage').className,'cells');
check(E('key0').disabled,true);reset();check(JSON.stringify(S()),init);check(E('key0').disabled,false);
check(html.includes('遊び方'),true);check(html.includes('id="inspector"'),true);
console.log(n+' checks passed');
