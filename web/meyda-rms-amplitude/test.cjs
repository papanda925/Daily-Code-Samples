// 固定教材のapp.jsを読み込み、模擬DOMとRMS計算で検査する。実Meydaではない。
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const state = {value: ".5"}, out = {textContent: ""};
const wave = {setAttribute(k,v){this[k]=v;}}, calls = [];
const Meyda = {extract(name,signal) {
  assert.equal(name,"rms");
  assert.equal(this.bufferSize,512);
  assert.equal(this.windowingFunction,"rect");
  assert.equal(signal.length,512);
  calls.push(signal.length);
  return Math.sqrt(Array.from(signal).reduce((s,x)=>s+x*x,0)/signal.length);
}};
const context = {document:{querySelector(id){return {"#v":state,"#wave":wave,"#out":out}[id];}},Meyda,console};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,"../../docs/demos/meyda-rms-amplitude/app.js"),"utf8"),context);
for(const [a,expected] of [[.5,"0.354"],[0,"0.000"],[1,"0.707"]]){
  state.value=String(a); state.oninput();
  assert.ok(out.textContent.includes("RMS "+expected+" / 理論値 "+expected),out.textContent);
  assert.equal(wave.d.split(/[ML]/).length-1,512);
  console.log(out.textContent);
}
assert.equal(calls.length,4);
console.log("PASS: mock API, signal generation, DOM output, 512 points");
