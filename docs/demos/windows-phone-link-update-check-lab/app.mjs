import {check} from "./model.mjs";
const el=id=>document.getElementById(id);
function show(){let r=check(el("version").value,el("kb").value,el("call").value);el("update").textContent=r.update;el("actual").textContent=r.call;}
for(const id of ["version","kb","call"])el(id).addEventListener("change",show);
el("reset").addEventListener("click",()=>{el("version").value="25H2";el("kb").value="KB5135566";el("call").value="unknown";show();el("version").focus()});show();
