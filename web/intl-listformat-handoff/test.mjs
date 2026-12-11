import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";

const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];

function launch(IntlObject = Intl) {
  const ids = ["locale", "kind", "summary", "budget", "schedule", "result", "note", "parts"];
  const controls = Object.fromEntries(ids.map(id => [id, {
    checked: true, lang: "ja", value: "", textContent: "", handlers: {},
    addEventListener(type, handler) { this.handlers[type] = handler; },
  }]));
  controls.locale.value = "ja";
  controls.kind.value = "conjunction";
  vm.runInNewContext(script, {Intl: IntlObject, document: {getElementById: id => controls[id]}});
  return controls;
}

test("initial Japanese conjunction", () => {
  const c = launch();
  assert.equal(c.result.textContent, "議事メモ、予算表、日程表");
  assert.equal(c.result.lang, "ja");
});
test("changing only Japanese list type changes literal parts", () => {
  const c = launch();
  c.kind.value = "disjunction";
  c.kind.handlers.change();
  assert.equal(c.result.textContent, "議事メモ、予算表、または日程表");
  assert.match(c.parts.textContent, /つなぎ: "、または"/);
});
test("switch locale then change conjunction to disjunction", () => {
  const c = launch();
  c.locale.value = "en";
  c.locale.handlers.change();
  assert.equal(c.result.textContent, "Meeting notes, Budget sheet, and Schedule");
  assert.equal(c.result.lang, "en");
  c.kind.value = "disjunction";
  c.kind.handlers.change();
  assert.equal(c.result.textContent, "Meeting notes, Budget sheet, or Schedule");
  assert.equal(c.parts.textContent.split("\n").filter(v => v.startsWith("項目: ")).length, 3);
});
test("two items and single item", () => {
  const c = launch();
  c.locale.value = "en";
  c.budget.checked = false;
  c.budget.handlers.change();
  assert.equal(c.result.textContent, "Meeting notes and Schedule");
  c.schedule.checked = false;
  c.schedule.handlers.change();
  assert.equal(c.result.textContent, "Meeting notes");
});
test("empty selection clears previous parts", () => {
  const c = launch();
  for (const id of ["summary", "budget", "schedule"]) c[id].checked = false;
  c.summary.handlers.change();
  assert.equal(c.result.textContent, "項目が選ばれていません");
  assert.equal(c.parts.textContent, "");
});
test("unsupported method labels a plain-separator fallback", () => {
  const c = launch({});
  assert.equal(c.result.textContent, "議事メモ / 予算表 / 日程表");
  assert.match(c.note.textContent, /整形ができない/);
  assert.equal(c.parts.textContent, "");
});
test("unsupported locale is not silently replaced", () => {
  const c = launch({ListFormat: {}}); // non-function path above is tested independently
  class UnsupportedLocale { static supportedLocalesOf() { return []; } }
  const d = launch({ListFormat: UnsupportedLocale});
  assert.equal(d.result.textContent, c.result.textContent);
  assert.match(d.note.textContent, /整形ができない/);
});
