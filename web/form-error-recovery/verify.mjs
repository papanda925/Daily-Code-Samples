import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const h=process.env.DEMO_HTML ?? readFileSync(new URL('./index.html', import.meta.url),'utf8');
const script=h.match(/<script>([\s\S]*?)<\/script>/)[1];
const elements=new Map();
let focus;
class El {
  constructor(tagName){this.tagName=tagName;this.children=[];this.attrs={};this.handlers={};this.dataset={};this.value='';}
  addEventListener(type,action){this.handlers[type]=action;}
  fire(type){this.handlers[type]?.({preventDefault(){}});}
  append(i){i.parent=this;this.children.push(i);}
  replaceChildren(){this.children=[];}
  remove(){this.parent.children=this.parent.children.filter(i=>i!==this);}
  querySelector(q){return this.children.find(i=>q==='[data-field="'+i.dataset.field+'"]');}
  setAttribute(k,v){this.attrs[k]=v;}
  removeAttribute(k){delete this.attrs[k];}
  focus(){focus=this.id;}
}
for(const id of ['purpose','room','purpose-error','room-error','error-summary','error-heading','error-list','status','check','department']){
 const x=new El(id==='room'?'SELECT':'INPUT');x.id=id;elements.set(id,x);
}
const get=id=>elements.get(id);
const document={getElementById:get,createElement:tag=>new El(tag)};
vm.runInNewContext(script,{document});
assert.ok(!/<form[\s>]/i.test(h)&&!/\b(fetch|XMLHttpRequest|sendBeacon)\b/.test(script));
get('department').value='架空部署';
get('check').fire('click');
assert.equal(focus,'error-heading');
assert.equal(get('error-list').children.length,2);
assert.equal(get('department').value,'架空部署');
const item=get('error-list').children[0];
assert.equal(item.children[0].href,'#purpose');
item.children[0].fire('click');
assert.equal(focus,'purpose');
assert.equal(get('purpose').attrs['aria-describedby'],'purpose-error');
get('purpose').value='架空説明会';get('purpose').fire('input');
assert.equal(get('error-list').children.length,1);
assert.equal(get('purpose').attrs['aria-invalid'],undefined);
get('error-list').children[0].children[0].fire('click');
assert.equal(focus,'room');
get('room').value='A';get('room').fire('change');
assert.equal(get('error-summary').hidden,true);
get('check').fire('click');
assert.match(get('status').textContent,/送信はしていません/);
assert.deepEqual([get('department').value,get('purpose').value,get('room').value],['架空部署','架空説明会','A']);
get('purpose').value=' ';get('check').fire('click');
assert.equal(get('error-list').children.length,1);
console.log('14 checks passed; simulated DOM only');
