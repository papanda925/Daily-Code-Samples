"use strict";
const assert = require("node:assert/strict");

const live = "https://papanda925.github.io/Daily-Code-Samples/demos/urlsearchparams-filter/#live";
const department = "総務 & 経理";

const first = new URL(live);
first.searchParams.set("department", department);
assert.equal(first.searchParams.get("department"), department);
assert.match(first.search, /%26/);
assert.match(first.search, /\+/);
assert.equal(first.hash, "#live");

const reopened = new URL(first.href);
assert.equal(reopened.searchParams.get("department"), department);

const plusValue = new URL(live);
plusValue.searchParams.set("department", "営業 + 企画");
assert.equal(plusValue.searchParams.get("department"), "営業 + 企画");
assert.match(plusValue.search, /%2B/);

const manuallyTypedPlus = new URL(live);
manuallyTypedPlus.search = "?department=営業+企画";
assert.equal(manuallyTypedPlus.searchParams.get("department"), "営業 企画");

console.log("PASS: delimiter, whitespace, literal plus, reload value, and #live preservation");
