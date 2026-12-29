// 自作の例題。IPAの過去問や出題範囲の完全なリストではない。
export const questions=[
 {prompt:"担当者が休むと発送が止まる可能性に気づく",answer:"特定",why:"何が起こり得るかを見つけています。"},
 {prompt:"発送が止まった場合、締切への影響を調べる",answer:"分析",why:"起こり得ることの影響を調べています。"},
 {prompt:"別のリスクと比べ、先に対処すべきか判断する",answer:"評価",why:"調べた結果をもとに優先度を判断しています。"},
 {prompt:"代わりの確認役を決める",answer:"対応",why:"リスクを減らすための具体的な対策を選んでいます。"}
];
export function assess(i,choice){let q=questions[i];if(!q)throw new Error("問題がありません");if(!['特定','分析','評価','対応'].includes(choice))throw new Error("選択肢を選んでください");return {correct:q.answer===choice,answer:q.answer,why:q.why,group:q.answer==="対応"?"リスク対応":"リスクアセスメント"};}
export function version(which){if(which==="current")return "現行制度のVer.1.6.5を参照。受験時期の適用資料はIPAで確認。";if(which==="future")return "2027年度以降の案Ver.2.0.2。受験時期の適用資料はIPAで確認。";throw new Error("資料を選んでください");}