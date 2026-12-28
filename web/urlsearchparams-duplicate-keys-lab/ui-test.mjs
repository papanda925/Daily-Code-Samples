import test from "node:test";
import assert from "node:assert/strict";
// 画面の配線と表示に必要な最小のDOM代用品。実ブラウザー描画やアクセシビリティの完全検証ではない。
class Element {
  constructor(){this.value="";this.textContent="";this.children=[];this.handlers={};this.disabled=false;}
  replaceChildren(){this.children=[];}
  append(...children){this.children.push(...children);}
  addEventListener(name,fn){this.handlers[name]=fn;}
  setAttribute(){}
  fire(name){if(name!=="click"||!this.disabled)this.handlers[name]?.();}
  visibleText(){return this.textContent+this.children.map(child=>child.visibleText()).join(" ");}
}
const ids=new Map();
const get=id=>{if(!ids.has(id))ids.set(id,new Element());return ids.get(id);};
globalThis.document={getElementById:get,createElement:()=>new Element()};
await import("../../docs/demos/urlsearchparams-duplicate-keys-lab/app.mjs");
const reset=()=>get("reset").fire("click");
const text=id=>get(id).visibleText();
test("初期状態で読み取りと2つの予想を比較でき、入力は変わらない",()=>{
  reset();
  assert.equal(text("first-count"),"1 件");
  assert.equal(text("all-count"),"2 件");
  assert.equal(text("append-count"),"3 件");
  assert.equal(text("set-count"),"1 件");
  assert.match(text("all-values"),/red.*blue/);
  assert.equal(get("query").value,"tag=red&tag=blue&task=check+only&empty=");
});
test("追加と置換は個別に実行でき、戻すと比較をやり直せる",()=>{
  reset();get("append").fire("click");
  assert.equal(text("all-count"),"3 件");assert.match(text("operation"),/2 件 → 3 件/);
  reset();get("set").fire("click");
  assert.equal(text("all-count"),"1 件");assert.match(text("operation"),/2 件 → 1 件/);
  assert.equal(get("query").value,"tag=green&task=check+only&empty=");
  reset();assert.equal(text("all-count"),"2 件");
});
test("空文字の存在と欠損を別々に表示する",()=>{
  reset();get("key").value="empty";get("key").fire("input");
  assert.equal(text("first-count"),"1 件");assert.match(text("first-values"),/空文字/);
  get("key").value="missing";get("key").fire("input");
  assert.equal(text("all-count"),"0 件");assert.match(text("summary"),/null/);
});
test("空のキーで実行ボタンを無効にし、長さ制限も維持する",()=>{
  reset();get("key").value=" ";get("key").fire("input");assert.equal(get("append").disabled,true);
  reset();get("query").value="a".repeat(1999);get("query").fire("input");assert.equal(get("append").disabled,true);
});
test("入力されたタグ風文字列をそのまま札の文字にする",()=>{
  reset();get("value").value="<img src=x onerror=alert(1)>";get("value").fire("input");get("append").fire("click");
  assert.match(text("all-values"),/<img src=x onerror=alert\(1\)>/);
});
