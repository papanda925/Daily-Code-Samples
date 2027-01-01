const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const C=require('../../docs/demos/papanda-performance-gallery/catalog.js');
class E{constructor(){this.children=[];this.attributes={};this.hidden=false;this.value='0';this.textContent='';}append(...v){this.children.push(...v)}replaceChildren(){this.children=[]}setAttribute(k,v){this.attributes[k]=v}addEventListener(){}}
const ids={};const doc={getElementById(id){return ids[id]??=(new E)},createElement(){return new E}};
let calls=[],frame;
const ctx={document:doc,PapandaPerformanceCatalog:C,PapandaPerformanceModel:{create(){return{draw(v){calls.push(v)}}}},devicePixelRatio:1,matchMedia:()=>({matches:false}),requestAnimationFrame(f){frame=f},Math,console};
const html=fs.readFileSync(__dirname+'/../../docs/demos/papanda-performance-gallery/index.html','utf8'),code=html.match(/<script>\n([\s\S]*?)<\/script>/)[1];vm.createContext(ctx);vm.runInContext(code,ctx);
assert.equal(ids.groups.children.length,6);
for(let g=0;g<6;g++){ids.groups.children[g].onclick();assert.equal(ids.actions.children.length,10);for(let a=0;a<10;a++){ids.actions.children[a].onclick();const clip=C.groups[g].items[a];assert.equal(ids.chosen.textContent,clip.label);assert.equal(ids.use.textContent,'使い道：'+clip.use);frame(1000);frame(1035);assert.equal(calls.at(-1).pose.id,clip.id)}}
ids.pause.onclick();assert.equal(ids.pause.attributes['aria-pressed'],'true');frame(1200);let p=calls.at(-1).pose;frame(2000);assert.deepEqual(calls.at(-1).pose,p);
ids.angle.value=90;ids.angle.oninput();frame(2001);assert(Math.abs(calls.at(-1).angle-Math.PI/2)<1e-6);
ids.front.onclick();assert.equal(ids.angle.value,0);ids.restart.onclick();
console.log('PASS 6 category controls / 60 action buttons / usage labels / freeze / angle / restart (DOM and renderer mocks)');
