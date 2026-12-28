export const rows=[[-1,"11/17 23:59:59"],[0,"11/18 00:00:00"],[9*3600,"11/18 09:00:00"],[86399,"11/18 23:59:59"],[86399.5,"11/18 23:59:59.5"],[86400,"11/19 00:00:00"]];
export const modes={date:[0,true,"当日00:00以下"],last:[86399,true,"当日23:59:59以下"],next:[86400,false,"翌日00:00未満"],inclusive:[86400,true,"翌日00:00以下"]};
export function evaluate(mode){const [end,inclusive,label]=modes[mode];const result=rows.map(([s,time])=>({time,include:s>=0&&(inclusive?s<=end:s<end)}));return {label,result,count:result.filter(r=>r.include).length};}
