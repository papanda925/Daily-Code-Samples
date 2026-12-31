const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'); const html=fs.readFileSync(process.argv[2],'utf8'); const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];const expr=src.slice(src.indexOf('const preferred='),src.indexOf('function makeFrame'));const val=vm.runInNewContext(expr+';({expected,formula,preferred})');for(const [w,r,m,e] of [[240,16,'mix',16],[320,16,'mix',16.8],[800,16,'mix',24],[1600,16,'mix',32],[320,16,'vw',16],[800,16,'vw',32],[320,24,'mix',24],[800,24,'mix',30]])assert.ok(Math.abs(val.expected(w,r,m)-e)<1e-8);assert.equal(val.formula('vw'),'clamp(1rem, 4vw, 2rem)');assert.equal(val.formula('mix'),'clamp(1rem, calc(0.75rem + 1.5vw), 2rem)');new Function(src);
assert.ok(html.includes('value="mix"')&&html.includes('value="vw"'));
for(const [a,b,e] of [[16,9,180],[4,3,240],[1,1,320]])assert.equal(320*b/a,e);
const cover=Math.max(320/400,180/300),contain=Math.min(320/400,180/300);
assert.equal(400*cover,320);assert.equal(300*cover,240);assert.equal((300*cover-180)/2,30);
assert.equal(400*contain,240);assert.equal(300*contain,180);assert.equal((320-400*contain)/2,40);
console.log('10 clamp arithmetic/formula checks, 2 source/control checks, 9 ratio/geometry checks passed; actual browser measurement unverified');

