"use strict";
// 比較を先頭に置く。同じ指示を二つの見本へ適用する。
const command=[
 {op:"test",path:"/status",value:"draft"},
 {op:"replace",path:"/status",value:"review"},
 {op:"add",path:"/labels/-",value:"要確認"}
];
// 教材で許可する組み合わせは三つだけ。認可の代替ではない。
const permitted=new Map([["test","/status"],["replace","/status"],["add","/labels/-"]]);
function formFor(state){
 return {title:"備品の補充（見本）",status:state,labels:["受付"]};
}
function evaluate(lib,original,patch=command){
 if(!patch.every(({op,path})=>permitted.get(op)===path&&permitted.has(op)))return {status:"rejected",output:null};
 try{
   // 検証あり・元を変更しない・プロトタイプ保護あり。
   const {newDocument}=lib.applyPatch(original,patch,true,false,true);
   return {status:"applied",output:newDocument};
 }catch(error){
   return {status:error?.name==="TEST_OPERATION_FAILED"?"test-failed":"error",output:null};
 }
}
if(typeof document!=="undefined"){
 const $=id=>document.getElementById(id),lib=globalThis.jsonpatch;
 if(typeof lib?.applyPatch==="function"){
   function show(state){
     const sample=state==="broken"?{...formFor("draft"),labels:null}:formFor(state);
     const result=evaluate(lib,sample),view=result.output??sample;
     $("before").textContent=JSON.stringify(sample,null,2);
     $("after").textContent=JSON.stringify(view,null,2);
     $("patch").textContent=JSON.stringify(command,null,2);
     $("status").dataset.result=result.status;
     $("stage").textContent=result.status==="applied"?"test・replace・add：すべて成功":result.status==="test-failed"?"test：不一致。後続の操作を実行しない":state==="broken"?"test・replaceは通る条件だが、add先が配列ではないためコピー全体を採用しない":"操作の検査で中止";
     $("status").textContent=result.status==="applied"?"適用：下書きだったため、状態を確認待ちにし、ラベルを追加しました。":
       result.status==="test-failed"?"中止：下書きではないためtestが失敗しました。入力のままです。":"中止：この操作は適用できません。";
     $("draft").setAttribute("aria-pressed",String(state==="draft"));
     $("approved").setAttribute("aria-pressed",String(state==="approved"));$("broken").setAttribute("aria-pressed",String(state==="broken"));
   }
   $("draft").addEventListener("click",()=>show("draft"));
   $("approved").addEventListener("click",()=>show("approved"));$("broken").addEventListener("click",()=>show("broken"));
   $("controls").hidden=false;show("draft");
 }
}
