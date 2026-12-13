import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const html = process.env.DEMO_HTML ?? readFileSync(new URL('./index.html',import.meta.url),'utf8');
const inline = html.match(/<script>([\s\S]*?)<\/script>/)[1];
assert.doesNotMatch(html, /<form[\s>]/i);
assert.doesNotMatch(inline,/\b(fetch|XMLHttpRequest|sendBeacon|localStorage)\b/);
assert.doesNotMatch(html, /<label[^>]*for="broken-note"/);
assert.match(html, /<input type="checkbox" id="broken-note"[^>]*><span class="caption">資料を同封する<\/span>/);
assert.match(html, /<input type="checkbox" id="fixed-note"><label for="fixed-note">資料を同封する<\/label>/);
assert.match(html, /<label><input type="checkbox" id="wrapped-note">資料を同封する<\/label>/);
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match=>match[1]);
assert.equal(new Set(ids).size,ids.length);
const boxes=['broken-note','fixed-note','wrapped-note'];
const elements=new Map(ids.map(id=>[id,{
  checked:false,textContent:'',handlers:new Map(),
  addEventListener(type, fn){this.handlers.set(type,fn);}
}]));
const elem=id=>elements.get(id);
vm.runInNewContext(inline,{document:{getElementById:elem}});
const states=()=>boxes.map(id=>elem(id+'-state').textContent);
assert.deepEqual(states(),['選択なし','選択なし','選択なし']);
elem('fixed-note').checked=true;
elem('fixed-note').handlers.get('change')();
assert.deepEqual(states(),['選択なし','選択あり','選択なし']);
elem('wrapped-note').checked=true;
elem('wrapped-note').handlers.get('change')();
assert.deepEqual(states(),['選択なし','選択あり','選択あり']);
elem('clear').handlers.get('click')();
assert.deepEqual(states(),['選択なし','選択なし','選択なし']);
assert.deepEqual(boxes.map(id=>elem(id).checked),[false,false,false]);
console.log('12 checks passed: markup and simulated display events, not native label clicks');
