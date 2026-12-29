import assert from "node:assert/strict";import {check} from "../../docs/demos/windows-phone-link-update-check-lab/model.mjs";
assert.match(check("25H2","KB5143899","unknown").update,/適用済み/);assert.equal(check("25H2","KB5143899","unknown").call,"通話未確認");
assert.match(check("26H1","KB5143899","yes").update,/未確認/);assert.match(check("26H1","KB5143901","no").update,/適用済み/);assert.equal(check("26H1","KB5143901","no").call,"症状が残る");assert.match(check("25H2","other","yes").update,/未確認/);
const nodes=new Map();globalThis.document={getElementById(id){if(!nodes.has(id))nodes.set(id,{value:"",events:{},textContent:"",addEventListener(n,f){this.events[n]=f},focus(){this.focused=true}});return nodes.get(id)}};
await import("../../docs/demos/windows-phone-link-update-check-lab/app.mjs");
nodes.get("reset").events.click();assert.match(nodes.get("update").textContent,/未確認/);
nodes.get("kb").value="KB5143899";nodes.get("kb").events.change();assert.match(nodes.get("update").textContent,/適用済み/);assert.equal(nodes.get("actual").textContent,"通話未確認");
nodes.get("call").value="no";nodes.get("call").events.change();assert.equal(nodes.get("actual").textContent,"症状が残る");console.log("10 assertions passed");