export const fixes={"24H2":"KB5143899","25H2":"KB5143899","26H2":"KB5143899","26H1":"KB5143901"};
// この表は2026年12月11日の既知問題にだけ対応する。
export function check(version,kb,call){
 const applied=fixes[version]===kb;
 return {update:applied?"修正KBを適用済み（架空設定）":"該当修正の適用は未確認",call:call==="yes"?"通話成功":call==="no"?"症状が残る":"通話未確認"};
}
