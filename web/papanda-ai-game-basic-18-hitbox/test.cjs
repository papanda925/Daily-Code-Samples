const fs=require("node:fs"),path=require("node:path");
const html=fs.readFileSync(process.argv[2]||path.resolve(__dirname,"../../docs/demos/papanda-ai-game-basic-18-hitbox/index.html"),"utf8");
const script=html.match(/<script>\n([\s\S]*?)<\/script>/)[1];
const ids={},results=[];const assert=(ok,label)=>{if(!ok)throw Error(label);results.push(label)};
for(const m of html.matchAll(/<(\w+)[^>]*?\bid="([^"]+)"/g)){assert(!ids[m[2]],"ID unique: "+m[2]);ids[m[2]]={textContent:"",innerHTML:"",events:{},addEventListener(n,fn){this.events[n]=fn}}}
const document={getElementById:id=>{if(!ids[id])throw Error("missing "+id);return ids[id]}};
const run=new Function("document",script+"\nreturn {getState:()=>state};")(document);
assert(JSON.stringify(run.getState())===JSON.stringify({"x":0,"wide":false}),"初期値");
const cases=[["right",{"x":10,"wide":false}],["right",{"x":20,"wide":false}],["right",{"x":30,"wide":false}],["right",{"x":40,"wide":false}],["right",{"x":50,"wide":false}],["wide",{"x":50,"wide":true}],["reset",{"x":0,"wide":false}]];const displays=[[4,"当たっていない"],[5,"当たり"]];
for(let i=0;i<cases.length;i++){const [a,expected]=cases[i];ids["b-"+a].onclick();assert(JSON.stringify(run.getState())===JSON.stringify(expected),"操作"+(i+1)+" "+a);assert(ids.status.textContent.length>0&&ids.visual.innerHTML.length>0,"表示"+(i+1));for(const [index,want] of displays)if(index===i)assert(ids.status.textContent.includes(want),"結果表示 "+want);}

assert(/name="viewport"/.test(html),"viewport");assert(!/<script[^>]+src=/i.test(html),"外部スクリプトなし");console.log(JSON.stringify(results));
