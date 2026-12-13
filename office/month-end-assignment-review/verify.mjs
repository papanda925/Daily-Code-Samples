import assert from 'node:assert/strict';

const history = {
  T01: [['A', '2026-09-01', '2026-11-29'], ['B', '2026-11-30', '']],
  T02: [['A', '2026-09-01', '2026-11-30'], ['B', '2026-11-30', '']],
  T03: [['C', '', '']],
  T04: [['D', '2026-12-01', '']],
  T05: [['E', '2026-09-01', '2026-11-30']],
  T06: [['F', '2026-09-01', ''], ['G', '2026-11-31', '']],
  T07: [['H', '2026-11-20', '2026-11-10']],
  T08: []
};

function validDate(value) {
  if (!/^20\d{2}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + 'T00:00:00Z');
  return Number.isFinite(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value;
}

function review(rows, cutoff) {
  if (!validDate(cutoff)) throw new Error('Invalid cutoff date');
  const candidates = [];
  let invalid = false;
  for (const [dept, start, end] of rows) {
    if (!dept || !validDate(start) ||
        (end !== '' && (!validDate(end) || end < start))) {
      invalid = true;
      continue;
    }
    if (start <= cutoff && (end === '' || cutoff <= end)) candidates.push(dept);
  }
  const status = invalid ? 'CHECK_DATA'
    : candidates.length === 0 ? 'NONE'
    : candidates.length === 1 ? 'ONE' : 'MULTIPLE';
  return [status, candidates];
}

const cutoff = '2026-11-30';
const expected = [
  ['ONE', ['B']], ['MULTIPLE', ['A', 'B']], ['CHECK_DATA', []], ['NONE', []],
  ['ONE', ['E']], ['CHECK_DATA', ['F']], ['CHECK_DATA', []], ['NONE', []]
];
Object.entries(history).forEach(([id, rows], i) => {
  const actual = review(rows, cutoff);
  assert.deepEqual(actual, expected[i]);
  console.log(id, actual[0], actual[1].join('/') || '-');
});
assert.deepEqual(review(history.T02, '2026-11-29'), ['ONE', ['A']]);
assert.deepEqual(review(history.T05, '2026-12-01'), ['NONE', []]);
assert.deepEqual(review([['A', '2028-02-29', '']], '2028-02-29'), ['ONE', ['A']]);
assert.throws(() => review([], '2026-02-29'), /Invalid cutoff/);
console.log('12 checks passed');
