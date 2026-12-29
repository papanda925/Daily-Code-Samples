const input = document.querySelector("#query");
const output = document.querySelector("#result");
// Parse once: URLSearchParams handles a leading question mark itself.
function compare(raw) {
  const params = new URLSearchParams(raw);
  const before = [...params.entries()];
  const beforeTags = params.getAll("tag");
  // sort() mutates this list; keep the earlier snapshot for comparison.
  params.sort();
  return {before,after:[...params.entries()],serialized:params.toString(),beforeTags,afterTags:params.getAll("tag")};
}
function cards(id, entries) {
  const list = document.querySelector(id);
  list.replaceChildren();
  entries.forEach(([key,value],i)=>{
    const card=document.createElement("li");
    card.textContent=(i+1)+". "+key+" = "+(value===""?"（空欄）":value);
    card.className=key==="tag"?"tag":"other";
    list.append(card);
  });
}
function run() {
  if(/^[a-z][a-z0-9+.-]*:\/\//i.test(input.value.trim())){
    cards("#before",[]);cards("#after",[]);
    output.textContent="URL全体ではなく、?以降の部分を入力してください。";return;
  }
  const r=compare(input.value);
  cards("#before",r.before);cards("#after",r.after);
  output.textContent=["並べ替え後："+r.serialized,"tagの値（前）："+JSON.stringify(r.beforeTags),"tagの値（後）："+JSON.stringify(r.afterTags),"項目数："+r.before.length+" → "+r.after.length,"同じキーの値順は変わりません。"].join("\n");
}
document.querySelector("#run").addEventListener("click",run);
for(const [id,value] of [["#example1","tag=red&z=9&tag=blue&a=1&tag=green"],["#example2","tag=green&z=9&tag=red&a=1&tag=blue"],["#example3","q=a+b&q=a%2Bb"],["#example4","b=2&a=1&b=3"]]){
  document.querySelector(id).addEventListener("click",()=>{input.value=value;run()});
}
run();
