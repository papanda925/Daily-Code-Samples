export const cases={relative:["../guide?lang=ja","https://example.com/docs/start"],nobase:["../guide?lang=ja",""],absolute:["https://example.com/a",""],mail:["mailto:hello@example.com",""]};
export function inspect(raw,base=""){
 raw=String(raw).trim();base=String(base).trim();
 if(!raw)return {parsed:false,web:null,message:"URLを入力してください。"};
 if(typeof URL.canParse!=="function")return {parsed:null,web:null,message:"URL.canParse非対応の環境です。"};
 if(!(base?URL.canParse(raw,base):URL.canParse(raw)))return {parsed:false,web:null,message:"URLとして解析できません。相対URLでは基準URLも確認してください。"};
 const url=base?new URL(raw,base):new URL(raw);const web=url.protocol==="http:"||url.protocol==="https:";
 return {parsed:true,web,href:url.href,protocol:url.protocol,host:url.host,message:web?"HTTP(S)の形式です。ただし安全性は調べていません。":"解析できますが、HTTP(S)ではありません。"};
}