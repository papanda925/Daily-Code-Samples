import test from "node:test";import assert from "node:assert/strict";import {valid,applyInput} from "../../docs/demos/excel-validation-alert-lab/model.mjs";
test("1～5の整数",()=>{assert.ok(valid(1)&&valid(5));assert.ok(!valid(0)&&!valid(10)&&!valid(2.5));});
test("停止は拒否",()=>assert.equal(applyInput(3,10,"stop","direct").current,3));
for(const mode of ["warning","info"])test(mode,()=>assert.equal(applyInput(3,10,mode,"direct").pending,10));
test("貼り付けは規則外が残る模擬",()=>assert.equal(applyInput(3,10,"stop","paste").current,10));
test("警告なし",()=>assert.equal(applyInput(3,10,"off","direct").current,10));