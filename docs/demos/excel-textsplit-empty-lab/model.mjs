export function splitSample(input){
 if(typeof input!=="string"||input.length>200)throw new Error("200文字以内の文字列を使ってください。");
 if(/["\r\n]/.test(input))throw new Error("引用符や改行を含むCSVは、この教材の対象外です。");
 if(input==="")throw new Error("入力例を選ぶか、文字列を入力してください。");
 const retained=input.split(",");
 const compact=retained.filter(v=>v!=="");
 if(!compact.length)throw new Error("すべてが空欄になる例は、この教材では比較しません。");
 return {retained,compact,removed:retained.length-compact.length};
}
