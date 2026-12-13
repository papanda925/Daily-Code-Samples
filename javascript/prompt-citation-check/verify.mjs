import assert from 'node:assert/strict';

const rules = {
  '第1条': '社内の会議には、社員が会議室を予約できる。',
  '第2条': '社外の参加者が来る場合は、社員が予約し、当日立ち会う。',
  '第3条': '飲食は禁止する。ただし、ふた付きの飲み物は持ち込める。'
};

function verifyCitation({ status, article, quote }) {
  if (status === '根拠不足') {
    return article === null && quote === null ? '保留の形' : '欄が矛盾';
  }
  if (status !== '回答案') return '状態不明';
  if (typeof article !== 'string' || !Object.hasOwn(rules, article)) return '条番号違い';
  if (typeof quote !== 'string' || quote.trim() === '') return '引用なし';
  return rules[article].includes(quote) ? '文字一致' : '引用不一致';
}

const cases = [
  ['社内会議', '回答案', '第1条', '社員が会議室を予約できる', '文字一致'],
  ['社外参加者', '回答案', '第2条', '社員が予約し、当日立ち会う', '文字一致'],
  ['オンライン配信', '根拠不足', null, null, '保留の形'],
  ['条番号を変更', '回答案', '第1条', '社員が予約し、当日立ち会う', '引用不一致'],
  ['引用に言葉を付加', '回答案', '第2条', '社員が予約し、毎日立ち会う', '引用不一致'],
  ['実在しない条', '回答案', '第4条', '社員が会議室を予約できる', '条番号違い'],
  ['保留に引用を付与', '根拠不足', '第2条', '社員が予約し、当日立ち会う', '欄が矛盾'],
  ['例外を切り落とした引用', '回答案', '第3条', '飲食は禁止する。', '文字一致'],
  ['空引用', '回答案', '第1条', ' ', '引用なし']
];

for (const [name,status,article,quote,expected] of cases) {
  const actual = verifyCitation({ status, article, quote });
  assert.equal(actual, expected, name);
  console.log(name + ': ' + actual);
}
console.log('9 checks passed');
