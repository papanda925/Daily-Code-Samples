// 架空の契約比較。実際の通信の可否を予測しない。
export const plans=[{id:"same",name:"そよかぜSIM",network:"A",voice:true,device:"separate"},{id:"other",name:"こもれびSIM",network:"B",voice:true,device:"separate"},{id:"data",name:"あおぞらSIM",network:"B",voice:false,device:"separate"},{id:"unknown",name:"はるかSIM",network:null,voice:null,device:"same"}];
export function assess(plan,scenario){
 if(!plan)throw new Error("候補を選んでください");
 const network=plan.network==null?"未確認":plan.network==="A"?"同じ網":"異なる網";
 const sharedDevice=plan.device==="same";
 let result;
 if(scenario==="network"){result=network==="未確認"?"契約先で網を確認":network==="同じ網"?"網Aへの共通依存が残る":"網Aへの共通依存を減らせる";}
 else if(scenario==="device"){result=sharedDevice?"同じ端末に依存":"端末故障への備えになる可能性";}
 else if(scenario==="voice"){result=plan.voice==null?"通話契約を確認":plan.voice?"音声通話契約あり":"必要な音声通話契約がない";}
 else throw new Error("目的を選んでください");
 return {network,sharedDevice,result,notice:"実際の通信可否は保証しません。利用場所・端末・契約内容を確認してください。"};
}