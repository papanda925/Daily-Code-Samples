const fs=require("node:fs"),path=require("node:path");
const html=fs.readFileSync(process.argv[2]||path.resolve(__dirname,"../../docs/demos/papanda-ai-game-basic-24-save-load/index.html"),"utf8");
const script=html.match(/<script>\n([\s\S]*?)<\/script>/)[1];
const ids={},results=[];const assert=(ok,label)=>{if(!ok)throw Error(label);results.push(label)};
for(const m of html.matchAll(/<(\w+)[^>]*?\bid="([^"]+)"/g)){assert(!ids[m[2]],"ID unique: "+m[2]);ids[m[2]]={textContent:"",innerHTML:"",events:{},addEventListener(n,fn){this.events[n]=fn}}}
const document={getElementById:id=>{if(!ids[id])throw Error("missing "+id);return ids[id]}};
const run=new Function("document",script+"\nreturn {getState:()=>state};")(document);
assert(JSON.stringify(run.getState())===JSON.stringify({"score":0,"saved":null,"message":"未保存"}),"初期値");
const cases=[["plus",{"score":1,"saved":null,"message":"未保存"}],["save",{"score":1,"saved":"{\"score\":1}","message":"保存した"}],["plus",{"score":2,"saved":"{\"score\":1}","message":"保存した"}],["load",{"score":1,"saved":"{\"score\":1}","message":"読み込んだ"}],["bad",{"score":1,"saved":"{\"score\":-1}","message":"壊れた例"}],["load",{"score":1,"saved":"{\"score\":-1}","message":"保存を読めないので現在の点数を維持"}]];const displays=[[3,"読み込んだ"],[5,"保存を読めない"]];
for(let i=0;i<cases.length;i++){const [a,expected]=cases[i];ids["b-"+a].onclick();assert(JSON.stringify(run.getState())===JSON.stringify(expected),"操作"+(i+1)+" "+a);assert(ids.status.textContent.length>0&&ids.visual.innerHTML.length>0,"表示"+(i+1));for(const [index,want] of displays)if(index===i)assert(ids.status.textContent.includes(want),"結果表示 "+want);}

assert(/name="viewport"/.test(html),"viewport");assert(!/<script[^>]+src=/i.test(html),"外部スクリプトなし");console.log(JSON.stringify(results));
