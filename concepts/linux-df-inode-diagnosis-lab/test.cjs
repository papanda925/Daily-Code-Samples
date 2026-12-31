const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2],'utf8');
const ids=['scenario','blocks','inodes','blockText','inodeText','report','decision','reset'];
const elements=Object.fromEntries(ids.map(id=>[id,{value:id==='scenario'?'inode':'',textContent:''}]));
const doc={getElementById:id=>elements[id]};
vm.runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],{document:doc});
let n=0;for(const [key,b,i,re] of [['inode',28,1000,/inode不足/],['blocks',40,200,/容量不足/],['both',40,1000,/両方/],['other',28,200,/以外/]]){
elements.scenario.value=key;elements.scenario.onchange();
assert.equal(elements.blocks.value,b);assert.equal(elements.inodes.value,i);assert.match(elements.report.textContent,new RegExp('Avail '+(40-b)+'G'));assert.match(elements.report.textContent,new RegExp('IFree '+(1000-i)));assert.match(elements.decision.textContent,re);n+=5;
}
elements.reset.onclick();assert.equal(elements.scenario.value,'inode');assert.equal(elements.inodes.value,1000);n+=2;console.log(n+' checks passed');
