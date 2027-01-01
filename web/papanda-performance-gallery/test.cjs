const fs=require('fs'),assert=require('node:assert/strict');
let u={},draws=[],geometry={},vs='',fsrc='';
const gl=new Proxy({}, {get(o,k){if(k in o)return o[k];if(k==='getShaderParameter'||k==='getProgramParameter')return ()=>true;if(k==='getAttribLocation')return ()=>1;if(k==='getUniformLocation')return (p,n)=>n;if(k==='createShader')return (t)=>({t});if(k==='shaderSource')return (s,c)=>{if(s.t===35633)vs=c;else fsrc=c;};if(k==='bufferData')return (target,a)=>{geometry[a instanceof Float32Array?'V':'I']=Array.from(a);};if(k==='uniform1f')return (n,v)=>u[n]=v;if(k==='uniformMatrix4fv')return (n,b,v)=>u[n]=Array.from(v);if(k==='uniform3fv')return (n,v)=>u[n]=Array.from(v);if(k==='drawElements')return ()=>draws.push({...u});if(k==='getError')return ()=>0;let constants={VERTEX_SHADER:35633,FRAGMENT_SHADER:35632,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963};if(k in constants)return constants[k];return ()=>({});}});

const model=require('../../docs/demos/papanda-performance-gallery/model.js'),catalog=require('../../docs/demos/papanda-performance-gallery/catalog.js');
const canvas={getContext:()=>gl,clientWidth:440,clientHeight:390,width:440,height:390};
const actor=model.create(canvas);
assert.equal(catalog.all.length,60);assert.equal(new Set(catalog.all.map(x=>x.id)).size,60);
const frames=[],signatures=new Map();
for(const clip of catalog.all){
 const signature=[];
 for(const time of [0,.35,.7]){
  draws=[];actor.draw({angle:0,pose:catalog.poseAt(clip.id,time)});
  assert.equal(draws.length,16,clip.id);assert(draws.every(d=>d.mvp.every(Number.isFinite)),clip.id);
  signature.push(JSON.stringify(draws));
  frames.push(draws);
 }
 const k=signature.join('|');assert(!signatures.has(k),'Identical clip '+clip.id+' '+signatures.get(k));signatures.set(k,clip.id);
}
console.log('PASS 60 distinct actions / 180 pose evaluations / finite matrices / 16 draw pieces per frame');
