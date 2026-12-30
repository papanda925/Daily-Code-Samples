"use strict";
const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict"),path=require("node:path");
const f=process.argv[2]||path.join(__dirname,"../../docs/demos/font-size-localstorage-fallback/index.html"),html=fs.readFileSync(f,"utf8"),code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
let n=0;function eq(a,b){assert.deepEqual(a,b);n++}function ok(a){assert.ok(a);n++}
function el(){const classes=new Set();return {value:"standard",checked:false,style:{},events:{},attributes:{},textContent:"",disabled:false,src:"",classList:{toggle(k,b){if(b)classes.add(k);else classes.delete(k)},contains(k){return classes.has(k)}},addEventListener(k,f){this.events[k]=f},setAttribute(k,v){this.attributes[k]=v}}}
const els=new Map();function E(k){if(!els.has(k))els.set(k,el());return els.get(k)}
const doc={getElementById:E,querySelector:k=>E(k.replace(/^#/,''))};
const saved=new Map([['unrelated','keep']]);const key='papanda:font-size-demo:v1';const storage={getItem:k=>saved.get(k)??null,setItem:(k,v)=>saved.set(k,v),removeItem:k=>saved.delete(k)};
function run(store=storage){els.clear();vm.runInNewContext(code,{document:doc,window:{localStorage:store}});}
run();eq(E('current').textContent,'標準');eq(E('saved').textContent,'保存なし');
E('size').value='large';E('size').events.change();eq(E('current').textContent,'大きめ');eq(E('saved').textContent,'大きめ');eq(saved.get(key),'large');eq(E('sample').style.fontSize,'1.4rem');
E('fail').checked=true;E('size').value='standard';E('size').events.change();eq(E('current').textContent,'標準');eq(E('saved').textContent,'大きめ');eq(saved.get(key),'large');
run();eq(E('current').textContent,'大きめ');E('clear').events.click();eq(saved.has(key),false);eq(saved.get('unrelated'),'keep');eq(E('current').textContent,'標準');
saved.set(key,'bad');run();eq(E('current').textContent,'標準');ok(E('saved').textContent.includes('想定外'));
run({getItem(){throw Error('read denied')},setItem(){throw Error('write denied')},removeItem(){throw Error('remove denied')}});eq(E('saved').textContent,'読み取り不能');E('size').value='large';E('size').events.change();eq(E('current').textContent,'大きめ');eq(E('saved').textContent,'読み取り不能');
console.log(n+" checks passed");
