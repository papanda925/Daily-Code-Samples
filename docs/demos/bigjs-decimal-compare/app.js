'use strict';
// 画面とテストで同じ計算関数を使う。ライブラリを読み込めないときは代替計算しない。
(function (root) {
  const preset = {
    tenths: ['0.1', '0.2', '0.3'],
    quarters: ['0.25', '0.5', '0.75'],
    shortage: ['0.1', '0.18', '0.3']
  };
  const plain = /^-?\d{1,6}(?:\.\d{1,12})?$/;
  function inspect(values, Big) {
    if (typeof Big !== 'function') return {error:'同梱の Big.js を読み込めません。vendor/big.js を確認してください。'};
    if (values.some(value => value.trim() === '')) return {error:'材料A・材料B・照合値の3欄を入力してください。'};
    if (values.some(value => !plain.test(value.trim()))) {
      return {error:'半角の数字と小数点を使ってください（整数部6桁、小数部12桁まで）。カンマ、単位、指数表記は使えません。'};
    }
    // 値を二つの経路で比較する。Big.js 側は Number を経由しない。
    const [a, b, target] = values.map(value => value.trim());
    const binary = Number(a) + Number(b);
    const decimal = new Big(a).plus(b);
    return {
      binary: String(binary), decimal: decimal.toString(),
      binaryMatch: binary === Number(target), decimalMatch: decimal.eq(target)
    };
  }
  root.DecimalLab = { inspect, preset };
  if (typeof document !== 'object') return;

  const byId = id => document.getElementById(id);
  const inputs = ['length-a','length-b','target'].map(byId);
  const calculate = byId('calculate');
  function show() {
    const result = inspect(inputs.map(input => input.value), root.Big);
    byId('status').textContent = result.error || '照合値: ' + inputs[2].value.trim() + ' m';
    byId('number').textContent = result.error ? '—' : result.binary + ' m';
    byId('decimal').textContent = result.error ? '—' : result.decimal + ' m';
    byId('number-match').textContent = result.error ? '判定なし' : (result.binaryMatch ? '一致' : '不一致');
    byId('decimal-match').textContent = result.error ? '判定なし' : (result.decimalMatch ? '一致' : '不一致');
  }
  calculate.addEventListener('click', show);
  byId('examples').addEventListener('click', event => {
    const key = event.target.dataset.case;
    if (!Object.hasOwn(preset, key)) return;
    preset[key].forEach((value, i) => { inputs[i].value = value; });
    show();
  });
  for (const input of inputs) input.addEventListener('keydown', event => {
    if (event.key === 'Enter') show();
  });
  calculate.disabled = false;
  document.querySelectorAll('[data-case]').forEach(button => { button.disabled = false; });
  show();
})(globalThis);
