"use strict";
const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict"),path=require("node:path");
const f=process.argv[2]||path.join(__dirname,"../../docs/demos/poster-object-position/index.html"),html=fs.readFileSync(f,"utf8"),code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
let n=0;function eq(a,b){assert.deepEqual(a,b);n++}function ok(a){assert.ok(a);n++}
function el(){const classes=new Set();return {value:"standard",checked:false,style:{},events:{},attributes:{},textContent:"",disabled:false,src:"",classList:{toggle(k,b){if(b)classes.add(k);else classes.delete(k)},contains(k){return classes.has(k)}},addEventListener(k,f){this.events[k]=f},setAttribute(k,v){this.attributes[k]=v}}}
const els=new Map();function E(k){if(!els.has(k))els.set(k,el());return els.get(k)}
const doc={getElementById:E,querySelector:k=>E(k.replace(/^#/,''))};
vm.runInNewContext(code,{document:doc});const src=E('art').src;eq(src,E('original').src);ok(src.startsWith('data:image/svg+xml,'));
eq(E('left').attributes['aria-pressed'],'true');E('center').onclick();eq(E('art').classList.contains('center'),true);eq(E('art').classList.contains('right'),false);eq(E('center').attributes['aria-pressed'],'true');ok(E('result').textContent.includes('50%'));
E('right').onclick();eq(E('art').classList.contains('center'),false);eq(E('art').classList.contains('right'),true);eq(E('right').attributes['aria-pressed'],'true');ok(E('result').textContent.includes('100%'));E('left').onclick();eq(E('art').classList.contains('right'),false);eq(E('art').src,src);eq(E('original').src,src);ok(html.includes('object-position:center'));
console.log(n+" checks passed");
