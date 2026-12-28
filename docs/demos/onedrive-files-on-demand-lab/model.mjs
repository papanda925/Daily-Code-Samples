// 実際のOneDriveには接続しない。架空のファイルに対する状態遷移だけを表す。
export const initial = () => ({online:true,selected:"guide",files:[
  {id:"guide",name:"旅行のしおり.pdf",size:12,state:"cloud"},
  {id:"photo",name:"旅の写真.zip",size:120,state:"local"},
  {id:"map",name:"地図.pdf",size:8,state:"pinned"}
]});
export const labels={cloud:"オンラインのみ",local:"端末で利用可能",pinned:"常時保持",deleted:"削除済み（模擬）"};
export function totals(s) {
  const files=s.files.filter(f=>f.state!=="deleted");
  return {cloud:files.reduce((a,f)=>a+f.size,0),local:files.filter(f=>f.state!=="cloud").reduce((a,f)=>a+f.size,0),count:files.length,offline:files.filter(f=>f.state==="local"||f.state==="pinned").length};
}
export function transition(state,action,id=state.selected){
  const s={...state,files:state.files.map(f=>({...f}))};
  if(action==="reset")return {state:initial(),message:"初期状態に戻しました。"};
  if(action==="network"){s.online=!s.online;return {state:s,message:s.online?"模擬ネットに接続しました。":"模擬ネットを切断しました。端末に中身がある資料だけ開けます。"};}
  const f=s.files.find(f=>f.id===id);
  if(!f)return {state:s,message:"ファイルを選んでください。"};
  if(action==="select"){s.selected=id;return {state:s,message:f.name+" を選びました。"};}
  if(f.state==="deleted")return {state:s,message:"削除済みです。初期状態に戻してやり直せます。"};
  const before=totals(s);
  let message="";
  switch(action){
    case "open":
      if(f.state==="cloud"&&!s.online)message="開けません。名前は見えますが、端末に中身がありません。";
      else if(f.state==="cloud"){f.state="local";message="中身をダウンロードして開きました。";}
      else message="端末に中身があるため開けました。";
      break;
    case "pin":
      if(f.state==="cloud"&&!s.online)message="今はダウンロードできません。ネットに接続してから常時保持してください。";
      else {f.state="pinned";message="常時保持する状態になりました。";}
      break;
    case "free":
      if(!s.online)message="この教材ではクラウド側の保存を確認できる接続中にだけ解放を試します。";
      else {f.state="cloud";message="端末の中身だけを解放しました。クラウドには残っています。";}
      break;
    case "delete":
      if(!s.online)message="この教材では同期後の削除をオンライン時だけ再現します。";
      else{f.state="deleted";message="同期後の削除を再現しました。クラウド側にも端末側にも資料が残りません（ごみ箱は省略）。";}
      break;
    default:return {state:s,message:"不明な操作です。"};
  }
  const after=totals(s);
  return {state:s,message:message+" 端末 "+before.local+" → "+after.local+" MB、クラウド "+before.cloud+" → "+after.cloud+" MB。"};
}
