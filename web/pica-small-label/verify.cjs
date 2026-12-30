"use strict";
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),vm=require("node:vm");
const dir=process.argv[2]||path.join(__dirname,"../../docs/demos/pica-small-label");
const pica=require(path.resolve(dir,"vendor/pica.min.js"));
const app=fs.readFileSync(path.join(dir,"app.js"),"utf8");
vm.runInThisContext(app);const P=globalThis.PicaCard;
let n=0;const ok=(v)=>{assert.ok(v);n++};const eq=(a,b)=>{assert.deepEqual(a,b);n++};
async function main(){
const src=P.stockCard().data;
for(const w of [96,64,48]){
 const d=await P.compare(pica,w);eq(d.h,w/2);eq(d.picked.length,w*w*2);eq(d.mixed.length,w*w*2);ok(d.picked.some((p,i)=>p!==d.mixed[i]));ok(d.mixed.every((p,i)=>i%4!==3||p===255));ok(d.source.data.every((p,i)=>p===src[i]));
 for(const x of [d.picked,d.mixed]){
  const counts=[0,100,180,220,256].map(t=>P.darkCount(x,t));eq(counts[0],0);eq(counts[4],w*w/2);ok(counts.every((v,i)=>!i||v>=counts[i-1]));eq(counts[1],x.filter((v,i)=>i%4===0&&v<100).length);
 }
 console.log(w,[100,180,220].map(t=>[P.darkCount(d.picked,t),P.darkCount(d.mixed,t)]));
}
await assert.rejects(P.compare(pica,80),/unsupported size/);n++;assert.throws(()=>P.darkCount(src,-1),/invalid threshold/);n++;
function el(){return {value:'100',textContent:'',hidden:false,events:{},attrs:{},addEventListener(k,f){this.events[k]=f},setAttribute(k,v){this.attrs[k]=v},getContext(){return{createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:()=>{}}}}}
const els=Object.fromEntries(['status','threshold','metrics','panels','source','nearest','pica'].map(k=>[k,el()]));
const buttons=[96,64,48].map(w=>({...el(),dataset:{width:String(w)}}));
let pending=[];
const factory=()=>({resizeBuffer:opts=>new Promise((resolve,reject)=>pending.push({opts,resolve,reject}))});
const ctx={pica:factory,document:{getElementById:k=>els[k],querySelectorAll:()=>buttons}};
vm.runInNewContext(app,ctx);
eq(els.panels.hidden,true);eq(pending.length,1);
const b=buttons[2],run=b.events.click({currentTarget:b});eq(pending.length,2);
const p=pending[1];p.resolve(await pica({features:['js']}).resizeBuffer(p.opts));await run;
eq(els.panels.hidden,false);eq(els.pica.width,48);ok(els.metrics.textContent.includes('近い1点 68 / 1152 px、Pica 0 / 1152 px'));
const older=pending[0];older.resolve(await pica({features:['js']}).resizeBuffer(older.opts));await new Promise(r=>setImmediate(r));eq(els.pica.width,48);
els.threshold.value='180';els.threshold.events.change();ok(els.metrics.textContent.includes('180 未満'));eq(els.pica.width,48);
const fail=buttons[0].events.click({currentTarget:buttons[0]});eq(els.panels.hidden,true);pending[2].reject(Error('fixture'));await fail;eq(els.panels.hidden,true);ok(els.status.textContent.includes('比較を表示できません'));ok(els.metrics.textContent.includes('待っています'));
console.log(n+' checks passed');
}
main().catch(e=>{console.error(e);process.exitCode=1});
