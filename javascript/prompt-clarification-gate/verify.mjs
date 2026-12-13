import assert from 'node:assert/strict';

const prices = { monochrome: 10, color: 30 };
const deliveryFee = { A: 100, B: 200 };
const own = (table, k) => typeof k === 'string' && Object.hasOwn(table, k);
const blank = x => x == null || (typeof x === 'string' && x.trim() === '');
const ask = field => ({ status: 'ASK', field });

function route({ copies, previousCopies, ink, receive, zone }) {
  if (blank(copies)) return ask('copies');
  if (!blank(previousCopies) && previousCopies !== copies) return ask('copies_conflict');
  if (!Number.isInteger(copies) || copies < 1) return ask('copies_invalid');
  if (copies > 100) return { status: 'MANUAL', reason: 'copies_over_limit' };
  if (!own(prices, ink)) return ask('ink');
  if (receive !== 'pickup' && receive !== 'delivery') return ask('receive');
  if (receive === 'delivery' && !own(deliveryFee, zone)) return ask('zone');
  return { status: 'ESTIMATE', amount: copies * prices[ink] +
    (receive === 'delivery' ? deliveryFee[zone] : 0) };
}

const pickup = { copies: 20, ink: 'monochrome', receive: 'pickup' };
const cases = [
  ['missing copies', { ...pickup, copies: '' }, { status: 'ASK', field: 'copies' }],
  ['conflict', { ...pickup, previousCopies: 10 }, { status: 'ASK', field: 'copies_conflict' }],
  ['invalid zero', { ...pickup, copies: 0 }, { status: 'ASK', field: 'copies_invalid' }],
  ['missing ink', { ...pickup, ink: null }, { status: 'ASK', field: 'ink' }],
  ['missing method', { ...pickup, receive: null }, { status: 'ASK', field: 'receive' }],
  ['delivery without zone', { ...pickup, receive: 'delivery' }, { status: 'ASK', field: 'zone' }],
  ['pickup ignores zone', pickup, { status: 'ESTIMATE', amount: 200 }],
  ['delivery zone A', { ...pickup, receive: 'delivery', zone: 'A' }, { status: 'ESTIMATE', amount: 300 }],
  ['color changes paper cost', { ...pickup, ink: 'color' }, { status: 'ESTIMATE', amount: 600 }],
  ['100 inclusive', { ...pickup, copies: 100 }, { status: 'ESTIMATE', amount: 1000 }],
  ['101 manual', { ...pickup, copies: 101 }, { status: 'MANUAL', reason: 'copies_over_limit' }],
  ['multiple blanks routes first', { ink: '', receive: '' }, { status: 'ASK', field: 'copies' }]
];

for (const [name, request, expected] of cases) {
  const actual = route(request);
  assert.deepEqual(actual, expected, name);
  console.log(name, JSON.stringify(actual));
}
console.log('12 checks passed');
