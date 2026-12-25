const fs=require("node:fs"),path=require("node:path");
const html=fs.readFileSync(process.argv[2]||path.resolve(__dirname,"../../docs/demos/papanda-ai-game-basic-27-bug-replay/index.html"),"utf8");
const script=html.match(/<script>\n([\s\S]*?)<\/script>/)[1];
const ids={},results=[];const assert=(ok,label)=>{if(!ok)throw Error(label);results.push(label)};
for(const m of html.matchAll(/<(\w+)[^>]*?\bid="([^"]+)"/g)){assert(!ids[m[2]],"ID unique: "+m[2]);ids[m[2]]={textContent:"",innerHTML:"",events:{},addEventListener(n,fn){this.events[n]=fn}}}
const document={getElementById:id=>{if(!ids[id])throw Error("missing "+id);return ids[id]}};
const run=new Function("document",script+"\nreturn {getState:()=>state};")(document);
assert(JSON.stringify(run.getState())===JSON.stringify({"score":0,"bug":false,"log":"開始"}),"初期値");
const cases=[["replay",{"score":0,"bug":false,"log":"開始 → 星 → 星 → 再挑戦"}],["bug",{"score":0,"bug":true,"log":"開始 → 星 → 星 → 再挑戦"}],["replay",{"score":2,"bug":true,"log":"開始 → 星 → 星 → 再挑戦"}],["bug",{"score":2,"bug":false,"log":"開始 → 星 → 星 → 再挑戦"}],["replay",{"score":0,"bug":false,"log":"開始 → 星 → 星 → 再挑戦"}]];const displays=[[2,"点数 2"],[4,"点数 0"]];
for(let i=0;i<cases.length;i++){const [a,expected]=cases[i];ids["b-"+a].onclick();assert(JSON.stringify(run.getState())===JSON.stringify(expected),"操作"+(i+1)+" "+a);assert(ids.status.textContent.length>0&&ids.visual.innerHTML.length>0,"表示"+(i+1));for(const [index,want] of displays)if(index===i)assert(ids.status.textContent.includes(want),"結果表示 "+want);}

assert(/name="viewport"/.test(html),"viewport");assert(!/<script[^>]+src=/i.test(html),"外部スクリプトなし");console.log(JSON.stringify(results));
