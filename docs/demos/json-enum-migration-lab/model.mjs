export const statuses = {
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
export const messages = csv.split('\n').slice(1).map(row => {
  const [id, status] = row.split(',');
  return id === 'R20' ? '{"id":"R20","status":' : JSON.stringify({ id, status });
});

export function accept(raw, allowed) {
  let item;
  try { item = JSON.parse(raw); }
  catch { return 'syntax_error'; }
  if (item === null || typeof item !== 'object' || Array.isArray(item) ||
      Object.keys(item).length !== 2 ||
      typeof item.id !== 'string' || !/^R\d{2}$/.test(item.id) ||
      typeof item.status !== 'string') return 'shape_error';
  return allowed.has(item.status) ? 'accepted' : 'unknown_status';
}

export function totals(allowed, input=messages) {
  const outcomes = input.map(raw => accept(raw, allowed));
  return {
    parsed: outcomes.filter(x => x !== 'syntax_error').length,
    accepted: outcomes.filter(x => x === 'accepted').length,
    unknown: outcomes.filter(x => x === 'unknown_status').length,
    syntax: outcomes.filter(x => x === 'syntax_error').length
  };
}

// 比較のためだけに指定された19件目を別の状態へ差し替える。
export function scenario(status,repair){const rows=[...messages];rows[18]=JSON.stringify({id:'R19',status});if(repair)rows[19]=JSON.stringify({id:'R20',status:'approved'});return rows}
