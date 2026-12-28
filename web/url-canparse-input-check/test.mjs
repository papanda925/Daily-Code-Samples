import test from "node:test";import assert from "node:assert/strict";import {cases,inspect} from "../../docs/demos/url-canparse-input-check/model.mjs";
test("相対＋基準",()=>assert.equal(inspect(...cases.relative).href,"https://example.com/guide?lang=ja"));
test("相対だけは失敗",()=>assert.equal(inspect(...cases.nobase).parsed,false));
test("絶対URL",()=>assert.equal(inspect(...cases.absolute).web,true));
test("mailtoは解析可能だがWebではない",()=>{const r=inspect(...cases.mail);assert.equal(r.parsed,true);assert.equal(r.web,false);});
test("空欄と不正基準",()=>{assert.equal(inspect("").parsed,false);assert.equal(inspect("a","not a URL").parsed,false);});
