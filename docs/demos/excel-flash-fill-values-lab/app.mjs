import {initial,fill,edit,rows} from "./model.mjs";
let s=initial();const $=id=>document.getElementById(id);
function render(){ $("result").replaceChildren(); for(const r of rows(s)){const tr=document.createElement("tr");for(const x of [r.code,r.fixed,r.formula]){const td=document.createElement("td");td.textContent=x;tr.append(td)}$("result").append(tr)} $("message").textContent=rows(s).some(r=>r.fixed!==r.formula)?"確定値と更新結果が異なる行があります。":"全行が一致しています。"}
$("fill").onclick=()=>{s=fill(s);render()};$("edit").onclick=()=>{s=edit(s);render()};$("reset").onclick=()=>{s=initial();render()};render();
