import test from "node:test";import assert from "node:assert/strict";import {samples,convert} from "../../docs/demos/word-text-to-table-lab/model.mjs";
test("タブで4行3列",()=>{let d=convert(samples.tabs,"tab");assert.equal(d.rows.length,4);assert.equal(d.columns,3);});
test("空白をタブ扱いしない",()=>assert.equal(convert(samples.spaces,"tab").columns,1));
test("カンマを選ぶと3列",()=>assert.equal(convert(samples.comma,"comma").columns,3));
test("不揃いを検出",()=>assert.equal(convert("A\tB\nC","tab").ragged,true));