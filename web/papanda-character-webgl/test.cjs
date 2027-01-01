const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../../docs/demos/papanda-character-webgl/index.html'),'utf8');
const code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
let u={},draws=[],frame,now=0,els={};
const gl=new Proxy({}, {get(o,k){
 if(k==='getShaderParameter'||k==='getProgramParameter')return ()=>true;
 if(k==='getAttribLocation')return ()=>1;
 if(k==='getUniformLocation')return (p,n)=>n;
 if(k==='uniform1f')return (n,v)=>u[n]=v;if(k==='uniformMatrix4fv')return (n,b,v)=>u[n]=Array.from(v);
 if(k==='uniform3fv')return (n,v)=>u[n]=Array.from(v);
 if(k==='drawElements')return ()=>draws.push({...u});
 if(k==='getError')return ()=>0;
 const constants={VERTEX_SHADER:35633,FRAGMENT_SHADER:35632,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963};
 if(k in constants)return constants[k];return ()=>({});
}});
function element(id){return els[id]??=( {style:{},listeners:{},attributes:{},value:id==='speed'?1:0,addEventListener(k,fn){this.listeners[k]=fn},setAttribute(k,v){this.attributes[k]=v}})}
const canvas=Object.assign(element('canvas'),{getContext:()=>gl,clientWidth:320,clientHeight:390,width:320,height:390,setPointerCapture(){}});
const ctx={document:{getElementById:element},window:{devicePixelRatio:1},performance:{now:()=>now},matchMedia:()=>({matches:false}),requestAnimationFrame(cb){frame=cb},console,Math,Float32Array,Uint16Array};
vm.createContext(ctx);vm.runInContext(code,ctx);
function render(t){now=t;draws=[];frame(t);assert(draws.every(d=>d.mvp.every(Number.isFinite)));return JSON.stringify(draws)}
const a=render(0),b=render(400);assert.notEqual(a,b,'wave changes matrices');assert.equal(draws.length,16);
element('dance').listeners.click();assert.equal(element('dance').attributes['aria-pressed'],'true');const c=render(800),d=render(1000);assert.notEqual(c,d,'dance changes matrices');
element('stop').listeners.click();const e=render(1100),f=render(1600);assert.equal(e,f,'stop freezes pose');
element('yaw').value=90;element('yaw').listeners.input();const g=render(1600);assert.notEqual(f,g,'yaw rotates static pose');assert.equal(element('yawValue').value,'90°');
element('reset').onclick();assert.equal(element('yawValue').value,'0°');
element('wave').listeners.click();element('speed').value=2;element('speed').listeners.input();assert.equal(element('speedValue').value,'2.0倍');
assert(html.includes('#FFF8F0')&&html.includes('#4A3425')&&html.includes('#222222')&&html.includes('#FFD7C2')&&html.includes('#E6F3FE'));
assert(!/<script[^>]+src=/i.test(html));
console.log('PASS: 16 meshes, wave, dance, freeze, yaw, reset, speed, fixed palette, no external script. WebGL calls mocked; browser rendering test separate.');
