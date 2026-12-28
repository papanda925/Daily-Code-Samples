import { SAMPLE_QUERY, inspectQuery, updateQuery } from "./query-utils.mjs";
const el = id => document.getElementById(id);
const query=el("query"), key=el("key"), value=el("value"), summary=el("summary"), encoded=el("encoded"), rows=el("rows"), operation=el("operation");
const defaultNote="どちらかの操作を選ぶと、前後の件数がここに表示されます。";
const previewButtons=[el("append"),el("set")];
// 配列の各値を札にする。利用者の入力はtextContentで表示し、HTMLとして解釈しない。
function chips(id,values) {
  const root=el(id); root.replaceChildren();
  if(!values.length){const label=document.createElement("span");label.className="empty";label.textContent="該当する値なし";root.append(label);return;}
  values.slice(0,24).forEach(v=>{
    const chip=document.createElement("span");chip.className="chip";
    const dot=document.createElement("span");dot.className="dot"+(["red","blue","green"].includes(v)?" "+v:"");dot.setAttribute("aria-hidden","true");
    const label=document.createElement("span");label.textContent=v===""?"（空文字）":v;chip.append(dot,label);root.append(chip);
  });
  if(values.length>24){const more=document.createElement("span");more.className="empty";more.textContent="ほか "+(values.length-24)+" 件";root.append(more);}
}
function showResult(prefix,values){el(prefix+"-count").textContent=values.length+" 件";chips(prefix+"-values",values);}
function clearResults(message){
  summary.textContent=message;rows.replaceChildren();encoded.textContent="";
  for(const prefix of ["first","all","append","set"]){el(prefix+"-count").textContent="未解析";chips(prefix+"-values",[]);}
  previewButtons.forEach(button=>button.disabled=true);
}
function render() {
  if (query.value.length>2000){clearResults("クエリーは2000文字以内にしてください");return null;}
  if(!key.value.trim()){clearResults("検索キーを入力してください");return null;}
  const data=inspectQuery(query.value,key.value);
  const first=data.first===null?[]:[data.first];
  showResult("first",first);showResult("all",data.all);
  summary.textContent=data.first===null?"この名前の条件はありません。get() は null、getAll() は空の配列です。":data.all.length>1?"get() は最初の1件だけ。getAll() なら "+data.all.length+" 件を失わずに読めます。":"同じ名前の条件は1件です。両方で1件を取得できます。";
  // 同じ現在入力から別々に追加・置換を計算する。ここでは入力欄を書き換えない。
  for(const mode of ["append","set"]){
    const updated=updateQuery(query.value,key.value,value.value,mode);
    const button=el(mode);
    if(updated.length>2000){button.disabled=true;el(mode+"-count").textContent="上限を超えます";chips(mode+"-values",[]);}
    else{button.disabled=false;showResult(mode,inspectQuery(updated,key.value).all);}
  }
  encoded.textContent=data.encoded;rows.replaceChildren();
  data.entries.slice(0,80).forEach(([name,entryValue],index)=>{
    const tr=document.createElement("tr");
    [String(index+1),name,entryValue===""?"（空文字）":entryValue].forEach(s=>{const td=document.createElement("td");td.textContent=s;tr.append(td);});
    rows.append(tr);
  });
  if(data.entries.length>80){const tr=document.createElement("tr"),td=document.createElement("td");td.colSpan=3;td.textContent="表示上限は80件です。残りは省略しました。";tr.append(td);rows.append(tr);}
  return data;
}
// 実際にボタンを押したときだけ結果のクエリーを入力欄へ反映する。
function change(mode){
  try{
    const before=render();if(!before||el(mode).disabled)return;
    const next=updateQuery(query.value,key.value,value.value,mode);
    if(next.length>2000)return;
    query.value=next;
    const after=render();
    if(!after)return;
    operation.textContent=(mode==="append"?"追加：":"置換：")+before.all.length+" 件 → "+after.all.length+" 件。"+(mode==="append"?"元の値を残しました。":"同じ名前の値を指定値1件にしました。");
  }catch(err){operation.textContent="操作できませんでした。入力を確かめてください。";}
}
function reset(){query.value=SAMPLE_QUERY;key.value="tag";value.value="green";operation.textContent=defaultNote;render();}
el("parse").addEventListener("click",()=>{operation.textContent=defaultNote;render();});
el("append").addEventListener("click",()=>change("append"));
el("set").addEventListener("click",()=>change("set"));
el("reset").addEventListener("click",reset);
for(const input of [query,key,value])input.addEventListener("input",()=>{operation.textContent=defaultNote;render();});
reset();
