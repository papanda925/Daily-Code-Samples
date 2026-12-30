export function inspect(sent,received,ack,work){
if(!['v1','v2'].includes(sent)||!['v1','v2','none'].includes(received)||!['lost','checked'].includes(ack)||!['pending','done'].includes(work))throw Error('invalid');
const label=x=>x==='v1'?'第1版':'第2版';
const shore=received==='none'?'受領記録なし':label(received)+'を受領／事務処理：'+(work==='done'?'完了':'未完了');
const ship=ack==='lost'?label(sent)+'を送信試行／受領未確認':received===sent?label(sent)+'を受領確認':label(sent)+'は受領未確認';
const next=ack==='lost'?'通信復旧後に番号・版を照会。自動再送しない':received===sent?(work==='done'?'同じ版の受領・処理を確認。再送不要':'同じ版を受領確認。処理は別に確認、再送不要'):'同じ版の受領記録がない。担当の手順で照会・再送を判断';
return {shore,ship,next};
}