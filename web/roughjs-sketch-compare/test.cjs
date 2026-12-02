// 実コードを読み込んで描画関数を模擬APIで検査する。ブラウザー描画とは別。
const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const source = fs.readFileSync(require("node:path").join(__dirname, "../../docs/demos/roughjs-sketch-compare/app.js"), "utf8");
const calls = [];
const elements = {};
for (const id of ["#sketch","#roughness","#value","#status","#reset"]) elements[id] = {value:"1",textContent:"",addEventListener(){},replaceChildren(...nodes){calls.push(nodes);}};
const context = {document:{querySelector:id=>elements[id]},rough:{svg:()=>({rectangle:(...args)=>args,circle:(...args)=>args})},console};
vm.createContext(context);
vm.runInContext(source,context);
vm.runInContext("drawSketch(rough, document.querySelector('#sketch'), 0); drawSketch(rough, document.querySelector('#sketch'), 3);",context);
assert.equal(calls[1][0][4].roughness,0);
assert.equal(calls[2][1][3].roughness,3);
assert.equal(calls[1][0][4].seed,calls[2][0][4].seed);
console.log("mock drawing test passed");
