export const initial=()=>({auto:true,cells:[{id:"A2",text:"https://example.com/help",kind:"attached",formula:""},{id:"A3",text:"手順書",kind:"formula",formula:'=HYPERLINK("https://example.com/help","手順書")'},{id:"A4",text:"連絡先（青い表示）",kind:"style",formula:""}]});
export function apply(s,id,op){return {...s,cells:s.cells.map(c=>{if(c.id!==id)return c;if(op==="remove"&&c.kind==="attached")return {...c,kind:"plain"};if(op==="values"&&c.kind==="formula")return {...c,kind:"plain",formula:""};if(op==="delete")return {...c,kind:"plain",formula:"",text:""};return c})}}
export const toggle=s=>({...s,auto:!s.auto});
export const input=s=>({...s,cells:[...s.cells.filter(c=>c.id!=="A5"),{id:"A5",text:"https://example.com/new",kind:s.auto?"attached":"plain",formula:""}]});
export const label=k=>({attached:"リンク付き文字",formula:"式で作ったリンク",style:"書式だけ（リンクなし）",plain:"文字のみ"}[k]);
