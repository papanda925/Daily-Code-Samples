"use strict";
const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict"),path=require("node:path");
const f=process.argv[2]||path.join(__dirname,"../../docs/demos/ink-overlay-isolation/index.html"),html=fs.readFileSync(f,"utf8"),code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
let n=0;function eq(a,b){assert.deepEqual(a,b);n++}function ok(a){assert.ok(a);n++}
function el(){const classes=new Set();return {value:"standard",checked:false,style:{},events:{},attributes:{},textContent:"",disabled:false,src:"",classList:{toggle(k,b){if(b)classes.add(k);else classes.delete(k)},contains(k){return classes.has(k)}},addEventListener(k,f){this.events[k]=f},setAttribute(k,v){this.attributes[k]=v}}}
const els=new Map();function E(k){if(!els.has(k))els.set(k,el());return els.get(k)}
const doc={getElementById:E,querySelector:k=>E(k.replace(/^#/,''))};
vm.runInNewContext(code,{document:doc});eq(E('print').classList.contains('isolated'),false);eq(E('toggle').attributes['aria-pressed'],'false');E('toggle').onclick();eq(E('print').classList.contains('isolated'),true);eq(E('toggle').attributes['aria-pressed'],'true');ok(E('result').textContent.includes('グループ内だけ'));E('background').onclick();for(const id of ['stage','compareA','compareB'])eq(E(id).classList.contains('warm'),true);eq(E('print').classList.contains('isolated'),true);ok(E('result').textContent.includes('暖色'));E('toggle').onclick();eq(E('print').classList.contains('isolated'),false);eq(E('stage').classList.contains('warm'),true);E('background').onclick();for(const id of ['stage','compareA','compareB'])eq(E(id).classList.contains('warm'),false);ok(html.includes('.print.isolated{isolation:isolate}'));ok(html.includes('mix-blend-mode:multiply'));
console.log(n+" checks passed");
