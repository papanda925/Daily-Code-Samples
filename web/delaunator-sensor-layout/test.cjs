const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const dir = path.resolve(__dirname, "../../docs/demos/delaunator-sensor-layout");
const read = name => fs.readFileSync(path.join(dir, name), "utf8");
const html=read("index.html");
const vendor=read("vendor/delaunator-classic.js");
const app=read("app.js");
assert(html.indexOf("vendor/delaunator-classic.js")<html.indexOf("app.js"));
function sandbox(withVendor) {
  const element = () => ({
    textContent: "", disabled: true, attrs: {}, kids: [], handlers: {},
    setAttribute(k,v){this.attrs[k]=v}, append(a){this.kids.push(a)},
    replaceChildren(){this.kids=[]}, addEventListener(k,fn){this.handlers[k]=fn}
  });
  const nodes = Object.fromEntries(["map","result","move"].map(k=>[k,element()]));
  const ctx = vm.createContext({
    document: {getElementById:id=>nodes[id],createElementNS:(_ns,tag)=>Object.assign(element(),{tag})}
  });
  if(withVendor) vm.runInContext(vendor,ctx,{filename:"vendor/delaunator-classic.js"});
  vm.runInContext(app,ctx,{filename:"app.js"});
  return {nodes,ctx};
}
const snapshot = e => e.kids.filter(x=>x.tag==="circle").map(x=>[x.attrs.cx,x.attrs.cy]);
const diagonals = e => e.kids.filter(x=>x.attrs.class==="diagonal").map(x=>[x.attrs.x1,x.attrs.y1,x.attrs.x2,x.attrs.y2]);
const {nodes,ctx}=sandbox(true);
assert.equal(nodes.move.disabled,false);
assert.match(nodes.result.textContent,/移動前：対角線 B–D ／ 三角形 2 個/);
assert.deepEqual(diagonals(nodes.map),[["280","50","70","150"]]);
const first = snapshot(nodes.map);
nodes.move.handlers.click();
assert.match(nodes.result.textContent,/移動後：対角線 A–C ／ 三角形 2 個/);
assert.deepEqual(diagonals(nodes.map),[["65","50","265","180"]]);
assert.deepEqual(snapshot(nodes.map).slice(0,3),first.slice(0,3));
assert.deepEqual(snapshot(nodes.map)[3],["70","213"]);
nodes.move.handlers.click();
assert.match(nodes.result.textContent,/移動前：対角線 B–D ／ 三角形 2 個/);
assert.deepEqual(snapshot(nodes.map),first);
const collinear=vm.runInContext("Delaunator.from([[0,0],[10,0],[20,0],[30,0]]).triangles.length",ctx);
assert.equal(collinear,0);
const duplicate=vm.runInContext("Delaunator.from([[0,0],[10,0],[0,10],[10,0]]).triangles.length",ctx);
assert.equal(duplicate,3);
const f=sandbox(false).nodes;
assert.equal(f.move.disabled,true);
assert.match(f.result.textContent,/読み込めません/);
console.log("OK: 初期・移動・復帰・固定3点・一直線・重複・読込失敗（実ライブラリ＋DOM代替）");
