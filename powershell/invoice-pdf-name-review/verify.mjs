function planNames(names, deptFolders, existingTargets, month) {
  const normalize = (value) => value.toUpperCase();
  const existing = new Set(existingTargets.map(normalize));

  const rows = names.map((name) => {
    const m = /^([A-Z][0-9]{2})_([0-9]{6})_([0-9]{4})\.[pP][dD][fF]$/.exec(name);
    if (!m || m[0] !== name) return { name, reason: "NAME" };
    const [, dept, period] = m;
    if (!Object.hasOwn(deptFolders, dept)) return { name, reason: "DEPT" };
    if (period !== month) return { name, reason: "MONTH" };
    return { name, target: deptFolders[dept] + "/" + name, reason: "CHECK" };
  });

  const counts = new Map();
  for (const row of rows) {
    if (row.reason !== "CHECK") continue;
    const key = normalize(row.target);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }

  return rows.map((row) => {
    if (row.reason !== "CHECK") return row;
    const key = normalize(row.target);
    if (existing.has(key)) return { ...row, reason: "EXISTS" };
    if (counts.get(key) > 1) return { ...row, reason: "BATCH" };
    return { ...row, reason: "CANDIDATE" };
  });
}

const names = [
  "A01_202611_0001.pdf",
  "A01_202611_0002.pdf",
  "A01_202611_0002.PDF",
  "B02_202611_0003.pdf",
  "A01-202611-0004.pdf",
  "Z99_202611_0005.pdf",
  "B02_202610_0006.pdf",
  "B02_202611_0007.pdf",
];
const deptFolders = { A01: "A01", B02: "B02" };
const existingTargets = ["B02/B02_202611_0003.PDF"];
const month = "202611";

const rows = planNames(names, deptFolders, existingTargets, month);
for (const row of rows) console.log([row.reason, row.name, row.target ?? "-"].join(" | "));
console.log("Review:", rows.filter((row) => row.reason !== "CANDIDATE").length);
console.log("Empty input:", planNames([], deptFolders, existingTargets, month).length);
