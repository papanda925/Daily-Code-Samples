// Paste into a JavaScript console or run with Node.js. This tests only the comparison calculation, not browser input sanitization.
function snap20(requested) {
  return Math.min(100, Math.max(0, Math.round(requested / 20) * 20));
}
const cases=[[0,0],[9,0],[10,20],[49,40],[50,60],[53,60],[90,100],[99,100],[100,100],[-1,0],[101,100]];
for(const [input,expected] of cases){if(snap20(input)!==expected)throw new Error("unexpected: "+input);}
console.log("11 calculation cases passed");
