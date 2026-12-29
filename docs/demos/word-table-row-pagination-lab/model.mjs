// 条件から参照先・表示結果を求める概念模型。Office本体は操作しない。
export function solve(split,height,space){const lines=5,fixed=height==="固定（2行分）",row=fixed?2:lines,remaining=space==="3行分"?3:6,first=Math.min(row,remaining),moves=row>remaining&&!split;return {現在のページ:moves?"空白（行を次へ）":first+"行分",次のページ:moves?row+"行分":Math.max(0,row-first)+"行分",文字の状態:fixed?"3行分が隠れる（概念）":"5行すべて表示（概念）"};}
