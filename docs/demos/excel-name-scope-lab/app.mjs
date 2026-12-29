import {solve} from "./model.mjs";
// セレクトの値だけを読み、結果カードを作り直す。
const ids=["sheet","local","qualified"];
export function render(){const v=ids.map(id=>document.getElementById(id).value);const result=solve(v[0],v[1].startsWith("あり"),v[2]);const box=document.getElementById("result");box.replaceChildren();for(const [key,value] of Object.entries(result)){const card=document.createElement("div");card.className="card";const heading=document.createElement("b");heading.textContent=key;const detail=document.createElement("span");detail.textContent=value;card.append(heading,detail);box.append(card);}}
document.getElementById("run").addEventListener("click",render);render();
