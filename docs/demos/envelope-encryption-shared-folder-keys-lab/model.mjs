// 架空の復元条件の判定。暗号化・実際の認証・鍵操作は行わない。
export function evaluate({file,wrapped,oldKey,restorePermission,memberPermission}) {
  const missing=[];
  if (!file) missing.push("暗号化済みのファイル");
  if (!wrapped) missing.push("対応する保護済みデータ鍵");
  if (!oldKey) missing.push("対応する管理鍵の版");
  if (!restorePermission) missing.push("復元処理への許可");
  return {missing,canRestore:missing.length===0,memberCanAccess:memberPermission};
}
