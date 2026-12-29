export const cases=[
{label:"企業窓口の相談が増えた",ok:true,reason:"302件から309件。対象と単位が同じ相談対応数を比較しています。"},
{label:"全国のサイバー被害が2.3%増えた",ok:false,reason:"全国の被害発生数も被害の分母も、この資料にはありません。"},
{label:"個人の方が企業より被害が多い",ok:false,reason:"窓口が異なり、被害件数や人口・企業数を比較していません。"},
{label:"全相談が被害後の相談だった",ok:false,reason:"第2四半期には平時の対策も21件含まれます。"},
{label:"7月〜9月の企業相談は309件",ok:true,reason:"対象期間と相談窓口を明記した、公表の総数です。"}];
export function compare(before,after){if(!Number.isSafeInteger(before)||!Number.isSafeInteger(after)||before<=0||after<0)throw new RangeError("件数");return {difference:after-before,percent:100*(after-before)/before}}
export function judge(i){if(!Number.isInteger(i)||!cases[i])throw new RangeError("選択");return cases[i]}
