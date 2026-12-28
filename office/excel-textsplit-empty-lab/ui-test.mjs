import test from "node:test";import assert from "node:assert/strict";
class E{constructor(){this.value="";this.textContent="";this.children=[];this.h={};}replaceChildren(){this.children=[];}append(...v){this.children.push(...v);}addEventListener(k,v){this.h[k]=v;}fire(k){this.h[k]?.();}}
const map=new Map();const el=id=>{if(!map.has(id))map.set(id,new E());return map.get(id);};globalThis.document={getElementById:el,createElement:()=>new E()};
await import("../../docs/demos/excel-textsplit-empty-lab/app.mjs");
test("初期3列・2列の比較と列のずれ",()=>{el("sample1").fire("click");assert.equal(el("keep-count").textContent,"3列");assert.equal(el("drop-count").textContent,"2列");assert.equal(el("drop").children[1].children[1].textContent,"東京");assert.match(el("drop").children[1].className,/shift/);});
test("場所なしの例で貸出中が3列目に来る",()=>{el("sample2").fire("click");assert.equal(el("drop").children[2].children[1].textContent,"貸出中");assert.equal(el("drop").children[3].children[1].textContent,"出力なし");});
test("スペースは残り、対象外データでは結果を消す",()=>{el("sample3").fire("click");assert.equal(el("drop-count").textContent,"3列");el("input").value='"a,b",c';el("input").fire("input");assert.equal(el("drop").children.length,0);assert.match(el("note").textContent,/対象外/);});
