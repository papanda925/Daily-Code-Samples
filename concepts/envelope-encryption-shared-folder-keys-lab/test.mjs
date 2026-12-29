import assert from "node:assert/strict";
import {evaluate} from "../../docs/demos/envelope-encryption-shared-folder-keys-lab/model.mjs";
const base={file:true,wrapped:true,oldKey:true,restorePermission:true,memberPermission:true};
assert.equal(evaluate(base).canRestore,true);
assert.deepEqual(evaluate({...base,memberPermission:false}),{missing:[],canRestore:true,memberCanAccess:false});
for(const part of ["file","wrapped","oldKey","restorePermission"]){
 const result=evaluate({...base,[part]:false});
 assert.equal(result.canRestore,false);
 assert.equal(result.missing.length,1);
}
console.log("条件判定の例が通りました");
