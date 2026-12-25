const fs=require("node:fs"),path=require("node:path");
const html=fs.readFileSync(process.argv[2]||path.resolve(__dirname,"../../docs/demos/papanda-skill-first-play-loop/index.html"),"utf8");
const script=html.match(/<script>\n([\s\S]*?)<\/script>/)[1];
const ids={};let results=[];function assert(ok,label){if(!ok)throw Error(label);results.push(label)}
for(const m of html.matchAll(/<(\w+)[^>]*?\bid="([^"]+)"[^>]*>/g)){assert(!ids[m[2]],"ID unique: "+m[2]);ids[m[2]]={textContent:"",value:"",disabled:false,events:{},addEventListener(n,fn){this.events[n]=fn}}}
const el=id=>{if(!ids[id])throw Error("missing "+id);return ids[id]};const document={getElementById:el};function click(id){let e=el(id);if(!e.disabled)e.onclick()}
new Function("document",script)(document);
assert(el("phase").textContent==="未開始","開始前");assert(el("play").disabled,"開始前の操作不可");click("start");assert(el("status").textContent==="0 / 3 灯","初期値");click("play");assert(el("l1").textContent==="●"&&el("l2").textContent==="○","1灯だけ点灯");click("play");click("play");assert(el("phase").textContent==="終了"&&el("status").textContent.includes("完成"),"3灯で終了");el("play").onclick();assert(el("status").textContent==="3 / 3 灯・完成","終了後は増えない");click("retry");assert(el("phase").textContent==="進行中"&&el("l1").textContent==="○"&&el("status").textContent==="0 / 3 灯","再挑戦で状態と表示が戻る");
assert(/name="viewport"/.test(html),"viewport");assert(!/<script[^>]+src=/i.test(html),"外部スクリプトなし");console.log(JSON.stringify(results));
