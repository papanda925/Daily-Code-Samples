export const cases={timeout:[3000,1500],finish:[500,3000],manual:[3000,5000]};
export function validate(work,limit){return Number.isInteger(work)&&Number.isInteger(limit)&&work>=0&&work<=10000&&limit>=1&&limit<=10000;}
export function elapsedProgress(elapsed,total){return total===0?100:Math.min(100,Math.max(0,elapsed/total*100));}
export function runWork(ms,signal){return new Promise((resolve,reject)=>{
 if(signal.aborted){reject(signal.reason);return;}
 const cleanup=()=>signal.removeEventListener("abort",onAbort);
 const timer=setTimeout(()=>{cleanup();resolve("処理完了");},ms);
 function onAbort(){clearTimeout(timer);cleanup();reject(signal.reason);}
 signal.addEventListener("abort",onAbort,{once:true});
});}
export function classify(error){return error?.name==="TimeoutError"?"時間切れで中止（TimeoutError）":error?.name==="AbortError"?"手動で中止（AbortError）":"中止：その他の理由";}
