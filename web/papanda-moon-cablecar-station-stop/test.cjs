"use strict";
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path'),file=process.argv[2]||path.join(__dirname,'../../docs/demos/papanda-moon-cablecar-station-stop/index.html');
const html=fs.readFileSync(file,'utf8'),code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
function element(){return{children:[],style:{},events:{},textContent:'',disabled:true,value:0,className:'',append(x){this.children.push(x)},replaceChildren(...xs){this.children=xs},addEventListener(n,f){this.events[n]=f},setAttribute(){}}}
const elements=new Map();function E(id){if(!elements.has(id))elements.set(id,element());return elements.get(id);}
const doc={hidden:false,events:{},getElementById:E,createElement:element,addEventListener(n,f){this.events[n]=f}};
const win={events:{},addEventListener(n,f){this.events[n]=f}};
let now=0;const c={document:doc,window:win,performance:{now:()=>now},requestAnimationFrame:()=>{}};
vm.createContext(c);vm.runInContext(code+'\n;globalThis.readState=()=>JSON.parse(JSON.stringify(state));globalThis.readActions=()=>actions;globalThis.evaluate=(s,a)=>step(s,a,0);globalThis.update=()=>frame();',c);
const S=()=>JSON.parse(JSON.stringify(c.readState())),reset=()=>E('start').events.click(),press=n=>{if(!E('key'+n).disabled)E('key'+n).events.click()};
const status=()=>E('status').textContent,inspector=()=>E('inspector').textContent;
let n=0;function check(a,b){assert.deepEqual(a,b);n++}
check(E('key0').disabled,true);check(inspector(),'スタートを押してください。');reset();check(E('key0').disabled,false);
const init=JSON.stringify(S());win.events.blur();check(E('key0').disabled,true);press(0);check(JSON.stringify(S()),init);now=3000;win.events.focus();check(E('key0').disabled,false);
let prevent=0;doc.events.keydown({key:'1',repeat:true,preventDefault(){prevent++}});check(prevent,0);check(JSON.stringify(S()),init);
for(const a of c.readActions()){const s=S(),old=JSON.stringify(s);c.evaluate(s,a);check(JSON.stringify(s),old)}
check(inspector().includes('次駅 4'),true);press(3);check(status(),'位置 ×・速度 ○');for(let station=0;station<3;station++){press(0);for(let j=0;j<4;j++)press(1);check(S().x,(station+1)*4);press(3);check(status(),'位置 ○・速度 ×');press(2);press(3);check(S().i,station+1);}check(S().end,true);reset();press(0);press(0);press(0);press(1);press(1);check(S().end,true);check(status(),'駅を通過した');
check(E('key0').disabled,true);reset();check(JSON.stringify(S()),init);check(E('key0').disabled,false);
check(html.includes('遊び方'),true);check(html.includes('id="inspector"'),true);
console.log(n+' checks passed');
