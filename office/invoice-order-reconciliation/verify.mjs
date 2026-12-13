function reviewInvoices(orders, invoiceLines) {
  const byOrder = new Map();
  for (const order of orders) {
    if (byOrder.has(order.key)) throw new Error("Duplicate order key");
    byOrder.set(order.key, []);
  }

  const seenLineIds = new Set();
  const exceptionLines = [];
  for (const line of invoiceLines) {
    if (seenLineIds.has(line.lineId)) throw new Error("Duplicate invoice line");
    seenLineIds.add(line.lineId);
    if (!byOrder.has(line.key)) {
      exceptionLines.push({ lineId: line.lineId, key: line.key, reason: "unknown order" });
      continue;
    }
    byOrder.get(line.key).push(line);
  }

  const items = [];
  for (const { key, amount } of orders) {
    const lines = byOrder.get(key);
    const billed = lines.reduce((total, line) => total + line.amount, 0);
    const reasons = [];
    if (lines.length === 0) {
      reasons.push("no invoice");
    } else {
      if (new Set(lines.map((line) => line.delivery)).size > 1) {
        reasons.push("split delivery");
      }
      if (lines.some((line) => line.discount > 0)) reasons.push("discount");
      if (billed !== amount) reasons.push("amount differs");
    }
    items.push({
      key, count: lines.length, billed,
      difference: lines.length === 0 ? null : billed - amount,
      reasons,
    });
  }
  return { items, exceptionLines };
}

const orders = [
  { key: "PO-01-01", amount: 10000 },
  { key: "PO-02-01", amount: 12000 },
  { key: "PO-03-01", amount:  8000 },
  { key: "PO-04-01", amount:  5000 },
  { key: "PO-05-01", amount:  7000 },
];
const lines = [
  { lineId: "B1", key: "PO-01-01", delivery: "D01", amount: 10000, discount: 0 },
  { lineId: "B2", key: "PO-02-01", delivery: "D02", amount:  5000, discount: 0 },
  { lineId: "B3", key: "PO-02-01", delivery: "D03", amount:  7000, discount: 0 },
  { lineId: "B4", key: "PO-03-01", delivery: "D04", amount:  7500, discount: 500 },
  { lineId: "B5", key: "PO-04-01", delivery: "D05", amount:  5500, discount: 0 },
  { lineId: "B6", key: "PO-99-01", delivery: "D99", amount:  1000, discount: 0 },
];

const result = reviewInvoices(orders, lines);
for (const item of result.items) console.log(JSON.stringify(item));
console.log("Exception:", JSON.stringify(result.exceptionLines));

const empty = reviewInvoices(orders.slice(0, 1), []);
console.log("Empty:", JSON.stringify(empty.items[0]));

try {
  reviewInvoices(orders, [...lines, lines[0]]);
  throw new Error("Duplicate check did not stop");
} catch (error) {
  if (error.message !== "Duplicate invoice line") throw error;
  console.log("Stopped:", error.message);
}
