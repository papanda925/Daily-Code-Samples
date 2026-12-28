import test from "node:test";import assert from "node:assert/strict";import {splitSample} from "../../docs/demos/excel-textsplit-empty-lab/model.mjs";
test("中間空欄を保持する",()=>assert.deepEqual(splitSample("A001,,東京"),{retained:["A001","","東京"],compact:["A001","東京"],removed:1}));
test("4列の台帳で状態が左へずれる",()=>assert.deepEqual(splitSample("EQ-014,担当A,,貸出中").compact,["EQ-014","担当A","貸出中"]));
test("連続区切りを2つ残す",()=>assert.equal(splitSample("A001,,,東京").retained.length,4));
test("スペースは空文字にしない",()=>assert.deepEqual(splitSample("A001, ,東京").compact,["A001"," ","東京"]));
test("先頭末尾空欄",()=>assert.deepEqual(splitSample(",A,").retained,["","A",""]));
test("引用符と改行・全部空欄は対象外",()=>{assert.throws(()=>splitSample('"a,b",c'));assert.throws(()=>splitSample("a\nb"));assert.throws(()=>splitSample(",,"));});
