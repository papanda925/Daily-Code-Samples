// ラベルによる模擬。実物の秘密やサービスへ接続しない。
export function inspect(scope,old,dev,prod){
if(!['shared','split'].includes(scope)||!['valid','revoked'].includes(old)||!['old','new'].includes(dev)||!['old','new'].includes(prod))throw Error('invalid case');
const reach=old==='revoked'?'古い情報は受付なし':scope==='shared'?'開発・本番で受付':'開発のみで受付';
const devOK=dev==='new'||old==='valid',prodOK=scope==='split'||prod==='new'||old==='valid';
const operations='開発：'+(devOK?'動作可能':'停止')+'／本番：'+(prodOK?'動作可能':'停止');
const remaining=old==='valid'?'古い情報がまだ有効。無効化の判断・確認が残る':(!devOK||!prodOK)?'利用処理の切替・動作確認が残る':'教材上の切替・無効化は一致。実環境は設定と利用記録で確認';
return {reach,operations,remaining};
}