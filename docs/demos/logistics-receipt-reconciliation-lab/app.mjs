import {cases,decide,summarize} from "./model.mjs";
const choices=[...document.querySelectorAll("select")], result=document.querySelector("#result");
function show(){
 const answers=choices.map(x=>x.value), s=summarize(answers);
 result.textContent=s.unanswered?"あと"+s.unanswered+"件を選んでください。":s.correct?"正解：新規1件・既存1件・保留1件。二重登録を避けられました。":"もう一度、箱数と既存記録を比べましょう。";
 document.querySelector("#counts").textContent="新規 "+s.newCount+"件 / 既存 "+s.existing+"件 / 保留 "+s.held+"件";
 for(let i=0;i<cases.length;i++) document.querySelector("#feedback"+i).textContent=!answers[i]?"未選択":answers[i]===decide(cases[i])?"✓ 判断一致":"見直そう";
}
choices.forEach(x=>x.addEventListener("change",show));
document.querySelector("#reset").addEventListener("click",()=>{choices.forEach(x=>x.value="");show();choices[0].focus()});
show();
