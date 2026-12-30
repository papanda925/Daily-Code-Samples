import assert from "node:assert/strict";
import {compare} from "../../docs/demos/month-end-folder-diff/model.mjs";
assert.equal(compare("copy").code,0);
assert.equal(compare("current").code,1);
assert.equal(compare("missing").code,2);
assert.equal(compare("copy").stdout,"");
assert.match(compare("current").stdout,/summary.txt differ/);
assert.match(compare("missing").stderr,/No such file/);
const nodes={};
globalThis.document={getElementById(id){return nodes[id]??={value:"copy",events:{},dataset:{},textContent:"",addEventListener(n,f){this.events[n]=f}}}};
await import("../../docs/demos/month-end-folder-diff/app.mjs");
for(const [mode,code,summary,next] of [
 ["copy","0","追加0・不足0・内容違い0",/提出要件/],
 ["current","1","追加1・不足1・内容違い1",/3件/],
 ["missing","2","追加・不足・内容違い：判定不能",/パス/],
 ["copy","0","追加0・不足0・内容違い0",/提出要件/]
]){
 nodes.mode.value=mode;nodes.mode.events.change();
 assert.equal(nodes.result.dataset.code,code);
 assert.match(nodes.result.textContent,new RegExp("終了コード "+code));
 assert.equal(nodes.diffsummary.textContent,summary);
 assert.match(nodes.next.textContent,next);
 assert.equal(nodes.stdout.textContent,compare(mode).stdout||"（出力なし）");
 assert.equal(nodes.stderr.textContent,compare(mode).stderr||"（出力なし）");
 assert.match(nodes.command.textContent,new RegExp("fixtures/"+mode+"$"));
}
console.log("34 assertions passed");
