const fs=require('fs'),assert=require('node:assert/strict');
let u={},draws=[],geometry={},vs='',fsrc='';
const gl=new Proxy({}, {get(o,k){if(k in o)return o[k];if(k==='getShaderParameter'||k==='getProgramParameter')return ()=>true;if(k==='getAttribLocation')return ()=>1;if(k==='getUniformLocation')return (p,n)=>n;if(k==='createShader')return (t)=>({t});if(k==='shaderSource')return (s,c)=>{if(s.t===35633)vs=c;else fsrc=c;};if(k==='bufferData')return (target,a)=>{geometry[a instanceof Float32Array?'V':'I']=Array.from(a);};if(k==='uniform1f')return (n,v)=>u[n]=v;if(k==='uniformMatrix4fv')return (n,b,v)=>u[n]=Array.from(v);if(k==='uniform3fv')return (n,v)=>u[n]=Array.from(v);if(k==='drawElements')return ()=>draws.push({...u});if(k==='getError')return ()=>0;let constants={VERTEX_SHADER:35633,FRAGMENT_SHADER:35632,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963};if(k in constants)return constants[k];return ()=>({});}});
const model=require('./character-model-v1.js');
const canvas={getContext:()=>gl,clientWidth:440,clientHeight:390,width:440,height:390};
const actor=model.create(canvas);
const poses=[
{angle:0,motion:'idle',expression:'smile'},
{angle:Math.PI/4,motion:'idle',expression:'smile'},
{angle:Math.PI/2,motion:'idle',expression:'smile'},
{angle:Math.PI,motion:'idle',expression:'smile'},
{angle:0,motion:'idle',expression:'surprised'},
{angle:0,motion:'idle',expression:'thinking'},
{angle:0,motion:'idle',expression:'happy'},
{angle:0,motion:'wave',time:0.15,expression:'smile'}
];
const frames=poses.map(p=>{draws=[];actor.draw(p);assert.equal(draws.length,16);assert(draws.every(d=>d.mvp.every(Number.isFinite)));return draws});
assert.notEqual(JSON.stringify(frames[0]),JSON.stringify(frames[1]));
// Facial expression changes shader only, every model matrix is identical.
for(const i of [4,5,6]) assert.deepEqual(frames[i].map(x=>x.model),frames[0].map(x=>x.model));
assert.notDeepEqual(frames[0].map(x=>x.expression),frames[4].map(x=>x.expression));
assert.throws(()=>actor.draw({motion:'unknown'}),/Invalid pose/);
console.log('8 poses verified; same 16 draw meshes; expression does not alter geometry');
