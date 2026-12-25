const fs=require("node:fs"),path=require("node:path");
const html=fs.readFileSync(process.argv[2]||path.resolve(__dirname,"../../docs/demos/papanda-ai-game-basic-28-add-feature/index.html"),"utf8");
const script=html.match(/<script>\n([\s\S]*?)<\/script>/)[1];
const ids={},results=[];const assert=(ok,label)=>{if(!ok)throw Error(label);results.push(label)};
for(const m of html.matchAll(/<(\w+)[^>]*?\bid="([^"]+)"/g)){assert(!ids[m[2]],"ID unique: "+m[2]);ids[m[2]]={textContent:"",innerHTML:"",events:{},addEventListener(n,fn){this.events[n]=fn}}}
const document={getElementById:id=>{if(!ids[id])throw Error("missing "+id);return ids[id]}};
const run=new Function("document",script+"\nreturn {getState:()=>state};")(document);
assert(JSON.stringify(run.getState())===JSON.stringify({"count":0,"effect":false}),"初期値");
const cases=[["take",{"count":1,"effect":false}],["take",{"count":2,"effect":false}],["take",{"count":3,"effect":false}],["take",{"count":3,"effect":false}],["reset",{"count":0,"effect":false}],["effect",{"count":0,"effect":true}],["take",{"count":1,"effect":true}],["take",{"count":2,"effect":true}],["take",{"count":3,"effect":true}]];const displays=[[2,"完成"],[8,"完成"]];
for(let i=0;i<cases.length;i++){const [a,expected]=cases[i];ids["b-"+a].onclick();assert(JSON.stringify(run.getState())===JSON.stringify(expected),"操作"+(i+1)+" "+a);assert(ids.status.textContent.length>0&&ids.visual.innerHTML.length>0,"表示"+(i+1));for(const [index,want] of displays)if(index===i)assert(ids.status.textContent.includes(want),"結果表示 "+want);}

assert(/name="viewport"/.test(html),"viewport");assert(!/<script[^>]+src=/i.test(html),"外部スクリプトなし");console.log(JSON.stringify(results));
