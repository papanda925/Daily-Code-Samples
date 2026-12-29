export function layout(p,g){if(![p,g].every(n=>Number.isInteger(n)&&n>=0&&n<=24))throw new RangeError("0–24");return {padding:p+"px",borderSpacing:g+"px",inside:p,outside:g}}
