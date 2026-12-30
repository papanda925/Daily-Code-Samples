"use strict";
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path'),file=process.argv[2]||path.join(__dirname,'../../docs/demos/papanda-self-record-ghost-race/index.html');
const html=fs.readFileSync(file,'utf8'),code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
function element(){return{children:[],style:{},events:{},textContent:'',disabled:true,value:0,className:'',append(x){this.children.push(x)},replaceChildren(...xs){this.children=xs},addEventListener(n,f){this.events[n]=f},setAttribute(){}}}
const elements=new Map();function E(id){if(!elements.has(id))elements.set(id,element());return elements.get(id);}
const doc={hidden:false,events:{},getElementById:E,createElement:element,addEventListener(n,f){this.events[n]=f}};
const win={events:{},addEventListener(n,f){this.events[n]=f}};
let now=0;const c={document:doc,window:win,performance:{now:()=>now},requestAnimationFrame:()=>{}};
vm.createContext(c);vm.runInContext(code+'\n;globalThis.readState=()=>JSON.parse(JSON.stringify(state));globalThis.readActions=()=>actions;globalThis.evaluate=(s,a)=>step(s,a);',c);
const S=()=>c.readState(),reset=()=>E('start').events.click(),press=n=>{if(!E('key'+n).disabled)E('key'+n).events.click()};
const status=()=>E('status').textContent,inspector=()=>E('inspector').textContent;
let n=0;function check(a,b){assert.deepEqual(a,b);n++}
check(E('key0').disabled,true);check(inspector(),'スタートを押してください。');reset();check(E('key0').disabled,false);
const init=JSON.stringify(S());win.events.blur();check(E('key0').disabled,true);press(0);check(JSON.stringify(S()),init);now=3000;win.events.focus();check(E('key0').disabled,false);
let prevent=0;doc.events.keydown({key:'1',repeat:true,preventDefault(){prevent++}});check(prevent,0);check(JSON.stringify(S()),init);
for(const a of c.readActions()){const s=S(),old=JSON.stringify(s);c.evaluate(s,a);check(JSON.stringify(s),old)}
check(inspector().includes('前回：なし'),true);press(2);check(status(),'先に完走する');check(S().log.length,0);press(1);for(let i=0;i<5;i++)press(0);check(S().end,true);check(S().log.length,6);check(status(),'記録完了');press(2);check(S().log.length,0);check(S().previous.length,6);check(inspector().includes('次の前回の操作：待機'),true);press(0);check(S().x,1);check(S().ghost,0);for(let i=0;i<4;i++)press(0);check(S().end,true);check(status(),'ゴーストより先に到着');press(2);for(let i=0;i<5;i++)press(0);check(status(),'同着');press(2);press(1);for(let i=0;i<5;i++)press(0);check(status(),'ゴーストが先着');
check(E('key0').disabled,true);reset();check(JSON.stringify(S()),init);check(E('key0').disabled,false);
check(html.includes('遊び方'),true);check(html.includes('id="inspector"'),true);
console.log(n+' checks passed');
