import test from "node:test";import assert from "node:assert/strict";import {validate,elapsedProgress,runWork,classify} from "../../docs/demos/abortsignal-any-timeout-lab/model.mjs";
test("正常完了",async()=>assert.equal(await runWork(10,AbortSignal.timeout(100)),"処理完了"));
test("時間切れ",async()=>{const c=new AbortController();await assert.rejects(runWork(100,AbortSignal.any([c.signal,AbortSignal.timeout(10)])),{name:"TimeoutError"});});
test("手動停止",async()=>{let c=new AbortController();let p=runWork(100,AbortSignal.any([c.signal,AbortSignal.timeout(200)]));c.abort(new DOMException("手動停止","AbortError"));await assert.rejects(p,{name:"AbortError"});});
test("既に停止済み",async()=>{let c=new AbortController();c.abort();await assert.rejects(runWork(10,c.signal),{name:"AbortError"});});
test("入力と進捗の範囲",()=>{assert.ok(validate(0,1));assert.ok(!validate(1.5,3)&&!validate(3,0));assert.equal(elapsedProgress(150,100),100);assert.equal(elapsedProgress(50,100),50);});
test("表示理由",()=>{assert.match(classify(new DOMException("","TimeoutError")),/時間切れ/);assert.match(classify(new DOMException("","AbortError")),/手動/);});
