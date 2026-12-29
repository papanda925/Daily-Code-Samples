// 実行済みの架空教材の出力を再現する。ブラウザー上でdiffを実行しない。
export const compare=mode=>({
 copy:{code:0,stdout:"",stderr:"",meaning:"比較した範囲で差分なし"},
 current:{code:1,stdout:"Only in fixtures/current: current-note.txt\nOnly in fixtures/previous: previous-note.txt\nFiles fixtures/previous/summary.txt and fixtures/current/summary.txt differ",stderr:"",meaning:"差分を確認する"},
 missing:{code:2,stdout:"",stderr:"diff: fixtures/missing: No such file or directory",meaning:"比較条件を確認し直す"}
})[mode];
