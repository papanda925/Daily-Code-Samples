import {evaluate} from "./model.mjs";
const ids=["file","wrapped","oldKey","restorePermission","memberPermission"];
const $=id=>document.getElementById(id);
function render(){
  const result=evaluate(Object.fromEntries(ids.map(id=>[id,$(id).checked])));
  $("restore").textContent=result.canRestore?"復元条件：そろっている（模擬）":"復元条件：不足あり";
  $("missing").textContent=result.missing.length?"不足："+result.missing.join("、"):"不足なし。実際の復号と内容確認は別に必要です。";
  $("access").textContent=result.memberCanAccess?"対象者の閲覧許可：あり":"対象者の閲覧許可：なし";
}
for(const id of ids)$(id).addEventListener("change",render);
$("reset").addEventListener("click",()=>{for(const id of ids)$(id).checked=true;render()});
render();
