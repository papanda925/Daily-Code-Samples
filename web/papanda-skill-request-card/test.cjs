const fs=require("node:fs"),path=require("node:path");
const html=fs.readFileSync(process.argv[2]||path.resolve(__dirname,"../../docs/demos/papanda-skill-request-card/index.html"),"utf8");
const script=html.match(/<script>\n([\s\S]*?)<\/script>/)[1];
const ids={};let results=[];function assert(ok,label){if(!ok)throw Error(label);results.push(label)}
for(const m of html.matchAll(/<(\w+)[^>]*?\bid="([^"]+)"[^>]*>/g)){assert(!ids[m[2]],"ID unique: "+m[2]);ids[m[2]]={textContent:"",value:"",disabled:false,events:{},addEventListener(n,fn){this.events[n]=fn}}}
const el=id=>{if(!ids[id])throw Error("missing "+id);return ids[id]};const document={getElementById:el};function click(id){let e=el(id);if(!e.disabled)e.onclick()}
new Function("document",script)(document);
assert(el("play").disabled,"開始前は無効");assert(el("prompt").textContent.includes("3個で終了"),"3個の完成条件");click("start");click("play");assert(el("status").textContent.startsWith("1 / 3"),"1回で1個");click("play");click("play");assert(el("status").textContent.includes("完成"),"3個で完成");el("play").onclick();assert(el("status").textContent.startsWith("3 / 3"),"終了後は増えない");click("retry");assert(el("status").textContent.startsWith("0 / 3"),"再挑戦は0個");el("kind").value="月";el("goal").value="2";click("make");assert(el("prompt").textContent.includes("月を集める")&&el("prompt").textContent.includes("2個で終了"),"条件を変えると依頼文も変わる");assert(el("play").disabled,"条件変更は未開始へ戻る");click("start");click("play");click("play");assert(el("status").textContent==="2 / 2 個・完成","変えた完成条件で終了");
assert(/name="viewport"/.test(html),"viewport");assert(!/<script[^>]+src=/i.test(html),"外部スクリプトなし");console.log(JSON.stringify(results));
