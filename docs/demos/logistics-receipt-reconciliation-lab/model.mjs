// 架空の荷受け帳。箱数が同じだけでは同じ荷物とは断定しない。
export const cases=[
 {ref:"例-245",boxes:3,receipt:null,confirmed:true},
 {ref:"例-246",boxes:2,receipt:{id:"R-101",boxes:2},confirmed:true},
 {ref:"例-247",boxes:4,receipt:{id:"R-102",boxes:3},confirmed:true}
];
export function decide(c){
 if(!c.confirmed) return "保留";
 if(c.receipt===null) return "新規登録";
 return c.receipt.boxes===c.boxes?"既存IDへ対応":"保留";
}
export function summarize(answers){
 const correct=cases.every((c,i)=>answers[i]===decide(c));
 return {correct,unanswered:cases.length-cases.filter((c,i)=>answers[i]).length,newCount:answers.filter(x=>x==="新規登録").length,existing:answers.filter(x=>x==="既存IDへ対応").length,held:answers.filter(x=>x==="保留").length};
}
