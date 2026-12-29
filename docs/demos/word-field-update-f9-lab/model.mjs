// 条件から参照先・表示結果を求める概念模型。Office本体は操作しない。
export function solve(edit,mode){const add=edit==="見出し追加",move=edit==="ページ移動",deleted=edit==="図の削除",pages=mode!=="更新しない",all=mode==="目次全体"||mode==="本文フィールド",cross=mode==="本文フィールド";return {目次:(add&&all?"はじめに・結果・まとめ":"はじめに・結果"),結果のページ:String(move&&pages?4:3),相互参照:deleted&&cross?"参照エラー（参照元なし）":"図2（以前の表示）",注意:cross?"表内のフィールドは別途確認":"選択した範囲だけ更新"};}
