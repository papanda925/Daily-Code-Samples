export const rows=[["S001","営業",1200],["S002","総務",800],["S003","営業",1500],["S004","経理",600],["S005","営業",900]];
export const visible=(row,filter)=>filter==="全部"||row[1]===filter;
// Excelの実装の再現ではなく、コピー対象の二つの集合を比較する。
export const copy=(filter,onlyVisible)=>rows.filter(row=>!onlyVisible||visible(row,filter)).map(row=>[...row]);
