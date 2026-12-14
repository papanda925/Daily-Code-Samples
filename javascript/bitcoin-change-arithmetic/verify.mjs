function split(inputs, payment, fee) {
  const total = inputs.reduce((a, b) => a + b, 0);
  const change = total - payment - fee;
  if (change < 0) return { shortBy: -change };
  return { payment, change, fee, outputs: change > 0 ? 2 : 1 };
}
const cases = [
  [[10000], 6500, 300, {payment:6500,change:3200,fee:300,outputs:2}],
  [[4000,3100], 6500, 300, {payment:6500,change:300,fee:300,outputs:2}],
  [[6800], 6500, 300, {payment:6500,change:0,fee:300,outputs:1}],
  [[6600], 6500, 300, {shortBy:200}],
  [[10000], 6500, 500, {payment:6500,change:3000,fee:500,outputs:2}]
];
for (const [inputs, payment, fee, expected] of cases) {
  const result = split(inputs,payment,fee);
  if (JSON.stringify(result) !== JSON.stringify(expected)) throw Error("unexpected result");
  console.log(JSON.stringify(result));
}
console.log("5/5 synthetic cases passed");
