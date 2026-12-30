import {compare} from "./model.mjs";
const el=id=>document.getElementById(id);
// 比較対象を変えても、元のフォルダーや実行済みの結果データは変更しない。
const descriptions={
  copy:["📄 summary.txt / previous-note.txt（前回と同じ）","追加0・不足0・内容違い0","比較した範囲では一致。提出要件を別に確認する。"],
  current:["📄 summary.txt / current-note.txt（今月版）","追加1・不足1・内容違い1","3件それぞれについて、今月必要な変更か確認する。"],
  missing:["フォルダーが存在しない","追加・不足・内容違い：判定不能","比較先のパスと読み取り条件を確認し、再度比較する。"]
};
function show(){
  const mode=el("mode").value,r=compare(mode),d=descriptions[mode];
  el("command").textContent="diff -qr --no-dereference -- fixtures/previous fixtures/"+mode;
  el("target").textContent=d[0];
  el("diffsummary").textContent=d[1];
  el("stdout").textContent=r.stdout||"（出力なし）";
  el("stderr").textContent=r.stderr||"（出力なし）";
  el("result").dataset.code=String(r.code);
  el("result").textContent="終了コード "+r.code+"： "+r.meaning;
  el("next").textContent=d[2];
}
el("mode").addEventListener("change",show);
show();
