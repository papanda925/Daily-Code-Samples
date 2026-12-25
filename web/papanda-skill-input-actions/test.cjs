const fs=require("node:fs"),path=require("node:path");
const html=fs.readFileSync(process.argv[2]||path.resolve(__dirname,"../../docs/demos/papanda-skill-input-actions/index.html"),"utf8");
const script=html.match(/<script>\n([\s\S]*?)<\/script>/)[1];
const ids={};let results=[];function assert(ok,label){if(!ok)throw Error(label);results.push(label)}
for(const m of html.matchAll(/<(\w+)[^>]*?\bid="([^"]+)"[^>]*>/g)){assert(!ids[m[2]],"ID unique: "+m[2]);ids[m[2]]={textContent:"",value:"",disabled:false,events:{},addEventListener(n,fn){this.events[n]=fn}}}
const el=id=>{if(!ids[id])throw Error("missing "+id);return ids[id]};const document={getElementById:el};function click(id){let e=el(id);if(!e.disabled)e.onclick()}
new Function("document",script)(document);
let event=(key,extra={})=>{let prevented=false;el("game").events.keydown({key,preventDefault(){prevented=true},...extra});return prevented};assert(el("status").textContent==="位置 0 / 4","初期位置");assert(event("ArrowRight"),"対象キーのみ既定動作を抑える");assert(el("status").textContent==="位置 1 / 4","右キーで1");click("right");assert(el("status").textContent==="位置 2 / 4","画面ボタンも1");event("ArrowRight",{repeat:true});assert(el("status").textContent==="位置 2 / 4","長押しの自動連続入力を除外");assert(!event("Tab")&&!event("ArrowLeft",{ctrlKey:true}),"対象外のキーを横取りしない");event("ArrowLeft");assert(el("status").textContent==="位置 1 / 4","左キー");click("left");click("left");assert(el("status").textContent==="位置 0 / 4","左端で停止");for(let i=0;i<5;i++)click("right");assert(el("status").textContent==="位置 4 / 4・到着","右端で停止");click("retry");assert(el("status").textContent==="位置 0 / 4","初期化");
assert(/name="viewport"/.test(html),"viewport");assert(!/<script[^>]+src=/i.test(html),"外部スクリプトなし");console.log(JSON.stringify(results));
