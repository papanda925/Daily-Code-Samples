import assert from 'node:assert/strict';

function receipt(rows) {
  return ['領収書（架空）', ...rows.map(([label, value]) => label + '：' + value)].join('\n');
}
const pairs = [
  ['架空さくら商店', '試験レジA'],
  ['架空しずく文具', '試験レジB'],
  ['架空こもれび屋', '試験レジC']
];
const same = pairs.map(([shop, till]) => ({
  raw: receipt([['店名', shop], ['レジ', till]]), expected: shop
}));
const swapped = pairs.map(([shop, till]) => ({
  raw: receipt([['レジ', till], ['店名', shop]]), expected: shop
}));
const absent = {
  raw: receipt([['レジ', '試験レジD'], ['合計', '200']]), expected: null
};
const ambiguous = {
  raw: receipt([['店名','架空ミズキ屋'], ['店名','架空ヤマボウシ店']]), expected: null
};
const extractByPosition = raw => raw.split('\n')[1]?.split('：')[1]?.trim() ?? null;
function extractByLabel(raw) {
  const shopLines = raw.split('\n').filter(line => line.startsWith('店名：'));
  return shopLines.length === 1 ? shopLines[0].slice('店名：'.length).trim() || null : null;
}
const count = (rows, fn) => rows.filter(row => fn(row.raw) === row.expected).length;
const counters = {
  same: [count(same,extractByPosition),count(same,extractByLabel)],
  swapped: [count(swapped,extractByPosition),count(swapped,extractByLabel)],
  absent: [count([absent],extractByPosition),count([absent],extractByLabel)],
  ambiguous: [count([ambiguous],extractByPosition),count([ambiguous],extractByLabel)]
};
assert.deepEqual(counters.same,[3,3]);
assert.deepEqual(counters.swapped,[0,3]);
assert.deepEqual(counters.absent,[0,1]);
assert.deepEqual(counters.ambiguous,[0,1]);
assert.deepEqual(same.map(row=>row.expected),swapped.map(row=>row.expected));
assert.equal(extractByLabel(receipt([['店名','  '],['レジ','試験レジZ']])),null);
assert.equal(extractByPosition(swapped[0].raw),'試験レジA');
assert.equal(extractByLabel(swapped[0].raw),'架空さくら商店');
for (const [key, value] of Object.entries(counters)) console.log(key, ...value);
console.log('8 checks passed; no LLM used');
