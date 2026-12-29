import fs from "node:fs";import assert from "node:assert/strict";import vm from "node:vm";
const html=fs.readFileSync(new URL("../../docs/demos/html-table-scope-requests/index.html",import.meta.url),"utf8");
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const element=()=>({attrs:{},events:{},classList:{s:new Set(),add(x){this.s.add(x)},remove(x){this.s.delete(x)}},setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]},addEventListener(k,v){this.events[k]=v},textContent:"",hidden:false});
function table(){const head={cells:[element(),element(),element()]};const rows=["総務","経理","受付"].map(()=>({cells:[element(),element(),element()]}));const buttons=["総務","経理","受付"].flatMap((dept,i)=>["受理","差し戻し"].map((kind,j)=>{const x=element(), cell={cellIndex:j+1,closest:()=>rows[i]};x.dataset={dept,kind,count:String([[12,2],[11,1],[9,0]][i][j])};x.closest=()=>cell;return x}));return {buttons,head,rows,hidden:false,querySelectorAll(q){return q==="td button"?buttons:[...head.cells,...rows.flatMap(x=>x.cells)].filter(x=>x.classList.s.has("picked"))},querySelector(){return head}}}
const nodes={mode:element(),semantic:table(),visual:table(),"mode-text":element(),selection:element()};nodes.mode.attrs["aria-pressed"]="false";vm.runInNewContext(script,{document:{getElementById:k=>nodes[k]}});
assert.match(nodes.selection.textContent,/総務／差し戻し／2件/);assert(nodes.semantic.rows[0].cells[0].classList.s.has("picked"));assert(nodes.semantic.head.cells[2].classList.s.has("picked"));
nodes.semantic.buttons[2].events.click();assert.match(nodes.selection.textContent,/経理／受理／11件/);
nodes.mode.events.click();assert(nodes.semantic.hidden&&!nodes.visual.hidden);assert.match(nodes.selection.textContent,/経理／受理／11件/);
nodes.visual.buttons[5].events.click();assert.match(nodes.selection.textContent,/受付／差し戻し／0件/);
nodes.mode.events.click();assert(!nodes.semantic.hidden&&nodes.visual.hidden);assert.match(nodes.selection.textContent,/受付／差し戻し／0件/);
assert.match(html,/<th[^>]+scope="row"/);assert.match(html,/<th[^>]+scope="col"/);console.log("11 assertions passed");