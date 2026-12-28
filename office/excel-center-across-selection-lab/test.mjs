import test from "node:test";import assert from "node:assert/strict";import {layout} from "../../docs/demos/excel-center-across-selection-lab/model.mjs";
test("中央表示は4セル",()=>assert.equal(layout("across").logical,4));
test("結合は1領域",()=>assert.equal(layout("merged").logical,1));
test("見た目を中央にする2方式",()=>assert.ok(layout("merged").renderAcross&&layout("across").renderAcross));
test("通常はA1に表示",()=>assert.equal(layout("normal").renderAcross,false));