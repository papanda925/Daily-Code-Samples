"use strict";
// sort() は元配列を変更する。toSorted() は並べ替えた新しい配列を返す。
const input = document.querySelector("#numbers");
const run = document.querySelector("#run");
const output = document.querySelector("#output");
function compare(text, mode = "asc") {
  // 空欄や不正な値を黙って0にしない。
  const parts = text.split(",").map(s => s.trim());
  if (parts.length < 2 || parts.length > 20 || parts.some(s => s === "" || !/^-?\d+(?:\.\d+)?$/.test(s))) {
    throw new Error("カンマ区切りで2〜20個の数値を入力してください。");
  }
  const values = parts.map(Number);
  if (values.some(n => !Number.isFinite(n))) throw new Error("有限の数値だけを入力してください。");
  const original = [...values];
  const comparator = mode === "text" ? undefined : mode === "desc" ? (a,b)=>b-a : (a,b)=>a-b;
  const sortedCopy = values.toSorted(comparator);
  // 比較用に別配列を作る。入力のvalues自体をsort()しない。
  const sortedInPlace = [...values];
  sortedInPlace.sort(comparator);
  return { original, sortedCopy, sortedInPlace, directBefore: [...original], directAfter: [...sortedInPlace], unchanged: JSON.stringify(values) === JSON.stringify(original) };
}
function cards(id,values){const dest=document.querySelector(id);dest.replaceChildren();for(const value of values){const e=document.createElement("li");e.textContent=String(value);dest.append(e)}}
function render(){try{if(typeof Array.prototype.toSorted!=="function")throw new Error("toSorted()に未対応です。新しいブラウザーでお試しください。");const r=compare(input.value,document.querySelector("#mode").value);cards("#original",r.original);cards("#copy",r.sortedCopy);cards("#sortbefore",r.directBefore);cards("#sortafter",r.directAfter);output.textContent="toSorted()側の元配列："+(r.unchanged?"変化なし":"変更あり")+"｜sort()を呼んだ比較用配列："+(JSON.stringify(r.directBefore)===JSON.stringify(r.directAfter)?"この入力では順番の変化なし":"順序が変更された");}catch(error){for(const id of ["#original","#copy","#sortbefore","#sortafter"])cards(id,[]);output.textContent="入力・実行エラー: "+error.message;}}
run.addEventListener("click",render);document.querySelector("#mode").addEventListener("change",render);for(const [id,value] of [["#example","10,2,7,2"],["#example2","3,20,1"],["#invalid","3,,1"]])document.querySelector(id).addEventListener("click",()=>{input.value=value;render()});render();
