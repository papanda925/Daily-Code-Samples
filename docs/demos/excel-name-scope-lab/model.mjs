// 条件から参照先・表示結果を求める概念模型。Office本体は操作しない。
export function solve(sheet,local,qualified){const explicit=qualified==="Sheet1!Rate";if(explicit && !local)return {参照先:"Sheet1の名前が存在しない",結果:"対象のローカル名なし（確認が必要）"};const scoped=local&&(explicit||sheet==="Sheet1");return {参照先:scoped?"Sheet1専用 Rate 20%":"ブック共通 Rate 10%",結果:String(scoped?200:100)};}
