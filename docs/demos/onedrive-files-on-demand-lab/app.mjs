import {initial,labels,totals,transition} from "./model.mjs";
const el=id=>document.getElementById(id);
let s=initial();
const icons={cloud:"☁",local:"○✓",pinned:"●✓",deleted:"×"};
function render(message){
 const t=totals(s);el("cloud").textContent=t.cloud+" MB";el("local").textContent=t.local+" MB";el("offline").textContent=t.offline+" / "+t.count+" 件";
 el("net-status").textContent=s.online?"接続中（模擬）":"切断中（模擬）";el("network").textContent=s.online?"模擬ネットを切る":"模擬ネットをつなぐ";
 const current=el("files");current.replaceChildren();
 for(const f of s.files){
  const button=document.createElement("button");button.type="button";button.className="file";button.setAttribute("aria-pressed",String(f.id===s.selected));
  const name=document.createElement("strong");name.textContent=f.name;const badge=document.createElement("span");badge.className="badge "+f.state;badge.textContent=icons[f.state]+" "+labels[f.state];const size=document.createElement("small");size.textContent=f.size+" MB";button.append(name,badge,size);
  button.addEventListener("click",()=>{apply("select",f.id);const focus=el("files").children[Array.from(s.files).findIndex(x=>x.id===f.id)];focus?.focus();});
  current.append(button);
 }
 const f=s.files.find(f=>f.id===s.selected);el("selected").textContent=f.name+" ｜ "+labels[f.state];
 el("cloud-place").textContent=f.state==="deleted"?"なし":f.size+" MB";
 el("local-place").textContent=f.state==="local"||f.state==="pinned"?f.size+" MB":"なし";
 for(const id of ["open","pin","free","delete"])el(id).disabled=f.state==="deleted";
 el("message").textContent=message;
}
function apply(action,id){const result=transition(s,action,id);s=result.state;render(result.message);}
for(const id of ["network","reset","open","pin","free","delete"])el(id).addEventListener("click",()=>apply(id));
render("しおりは青い雲。まず模擬ネットを切り、開けるか試しましょう。");
