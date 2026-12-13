import assert from 'node:assert/strict';

const statuses = {
  v1: new Set(['approved', 'rejected']),
  v2: new Set(['approved', 'rejected', 'needs_review'])
};
const csv = [
  'id,status',
  ...Array.from({ length: 18 }, (_, i) =>
    'R' + String(i + 1).padStart(2, '0') + ',' + (i % 2 ? 'rejected' : 'approved')),
  'R19,needs_review',
  'R20,approved'
].join('\n');
// Limited fixture: two ASCII columns, no commas or quotes inside values.
const messages = csv.split('\n').slice(1).map(row => {
  const [id, status] = row.split(',');
  return id === 'R20' ? '{"id":"R20","status":' : JSON.stringify({ id, status });
});

function accept(raw, allowed) {
  let item;
  try { item = JSON.parse(raw); }
  catch { return 'syntax_error'; }
  if (item === null || typeof item !== 'object' || Array.isArray(item) ||
      Object.keys(item).length !== 2 ||
      typeof item.id !== 'string' || !/^R\d{2}$/.test(item.id) ||
      typeof item.status !== 'string') return 'shape_error';
  return allowed.has(item.status) ? 'accepted' : 'unknown_status';
}

function totals(allowed) {
  const outcomes = messages.map(raw => accept(raw, allowed));
  return {
    parsed: outcomes.filter(x => x !== 'syntax_error').length,
    accepted: outcomes.filter(x => x === 'accepted').length,
    unknown: outcomes.filter(x => x === 'unknown_status').length,
    syntax: outcomes.filter(x => x === 'syntax_error').length
  };
}
const v1 = totals(statuses.v1), v2 = totals(statuses.v2);
assert.deepEqual(v1,{parsed:19,accepted:18,unknown:1,syntax:1});
assert.deepEqual(v2,{parsed:19,accepted:19,unknown:0,syntax:1});
assert.equal(accept(messages[18],statuses.v1),'unknown_status');
assert.equal(accept(messages[18],statuses.v2),'accepted');
assert.equal(accept(messages[19],statuses.v2),'syntax_error');
assert.equal(accept('{"id":"R19"}',statuses.v2),'shape_error');
assert.equal(accept('{"id":"R19","status":9}',statuses.v2),'shape_error');
assert.equal(accept('{"id":"R19","status":"new_future"}',statuses.v2),'unknown_status');
assert.equal(accept(messages[0],statuses.v2),'accepted');
console.log('v1',JSON.stringify(v1));
console.log('v2',JSON.stringify(v2));
console.log('9 checks passed');
