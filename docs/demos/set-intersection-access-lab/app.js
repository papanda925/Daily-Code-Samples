"use strict";
// Set.intersection は両方の集合に存在する要素だけを返す。
// 配列と違い、Set 内の同じ値は1回しか保持されない。
const output = document.querySelector("#result");
const requested = document.querySelector("#requested");
const allowed = document.querySelector("#allowed");
const run = document.querySelector("#run");
function parseIds(text) {
  // 空欄は空集合。カンマ区切りの前後の空白を除き、空要素を捨てる。
  return new Set(text.split(",").map(value => value.trim()).filter(Boolean));
}
function evaluate() {
  const wants = parseIds(requested.value);
  const grants = parseIds(allowed.value);
  // 非対応ブラウザでは誤った判定をせず明示的に案内する。
  if (typeof Set.prototype.intersection !== "function" || typeof Set.prototype.difference !== "function") {
    for(const id of ["#common","#denied","#unused"])document.querySelector(id).replaceChildren();
    output.textContent = "このブラウザはSet.intersection()に未対応です。最新版のブラウザで試してください。";
    return;
  }
  const common = wants.intersection(grants);
  const denied = wants.difference(grants);
  const unused=grants.difference(wants);
  for(const [id,data] of [["#common",common],["#denied",denied],["#unused",unused]]){const list=document.querySelector(id);list.replaceChildren();for(const x of [...data].sort()){const chip=document.createElement("li");chip.textContent=x;list.append(chip)}if(!data.size){const empty=document.createElement("li");empty.textContent="なし";list.append(empty)}}
  const granted = [...common].sort();
  const rejected = [...denied].sort();
  output.textContent = [
    "要求数（重複除外）: " + wants.size,
    "許可数（重複除外）: " + grants.size,
    "共通: " + (granted.join(", ") || "なし"),
    "許可されない要求: " + (rejected.join(", ") || "なし")
  ].join("\n");
}
run.addEventListener("click", evaluate);
document.querySelector("#all").addEventListener("click",()=>{requested.value="read, export";allowed.value="read, export";evaluate()});document.querySelector("#none").addEventListener("click",()=>{allowed.value="";evaluate()});document.querySelector("#reset").addEventListener("click",()=>{requested.value="read, write, delete, read";allowed.value="read, export";evaluate()});
evaluate();
