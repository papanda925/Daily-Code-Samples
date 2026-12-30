const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync(process.argv[2],'utf8');
const app=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const nodes=new Map();
class E {
 constructor(id){this.id=id;this.value=id==='height'?'64':id==='pad'?'0':'';this.checked=id==='definition';this.disabled=false;this.textContent='';this.style={props:{},setProperty:(k,v)=>this.style.props[k]=v};this.top=0;this.h=64;this.clientHeight=260;this.clientTop=0;this.scrollTop=120}
 click(){if(this.disabled)return;if(this.id==='definition'){this.checked=!this.checked;this.dispatchEvent(new Event('change'))}else this.onclick?.({target:this})}
 dispatchEvent(ev){this['on'+ev.type]?.({target:this})}
 addEventListener(type,fn){this['on'+type]=fn}
 getBoundingClientRect(){return {top:this.top,height:this.h}}
 scrollIntoView(args){this.args=args}
}
const document={getElementById(id){if(!new RegExp('id="'+id+'"').test(html))throw Error('missing '+id);if(!nodes.has(id))nodes.set(id,new E(id));return nodes.get(id)}};
class Event{constructor(type){this.type=type}}
const results=[];
const tests=fs.readFileSync(process.argv[3],'utf8');
vm.runInNewContext(app+'\n'+tests,{document,Event,results});
console.log(JSON.stringify({passed:results.length,tests:results}));
