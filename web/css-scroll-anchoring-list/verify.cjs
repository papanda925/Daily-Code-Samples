const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname,'../../docs/demos/css-scroll-anchoring-list');
const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
const script = fs.readFileSync(path.join(root,'app.js'),'utf8');
const nodes = {};
for (const id of ['auto','none','amount','result','support','add','reset']) {
  assert.ok(html.includes('id="'+id+'"'));
  nodes[id]={children:[],scrollTop:0,value:'3',replaceChildren(...a){this.children=a},prepend(...a){this.children.unshift(...a)},addEventListener(_,f){this.click=f}};
}
vm.runInNewContext(script,{document:{getElementById:id=>nodes[id],createElement:()=>({})},requestAnimationFrame:f=>f(),CSS:{supports:()=>true}});
assert.equal(nodes.auto.children.length,40);
assert.equal(nodes.auto.scrollTop,432);
nodes.add.click();
assert.equal(nodes.auto.children.length,43);
assert.equal(nodes.none.children[3].textContent,'元の記録 1');
assert.equal(nodes.add.disabled,false);
nodes.amount.value='5';nodes.add.click();
assert.equal(nodes.none.children.length,48);
nodes.reset.click();
assert.equal(nodes.none.children.length,40);
assert.ok(!/fetch\\s*\\(|localStorage|sessionStorage|innerHTML|XMLHttpRequest/.test(script));
console.log('PASS: mock DOM reset, 3/5-row prepend, IDs, static safety; browser layout not tested');
