export const extractByPosition = raw => raw.split('\n')[1]?.split('：')[1]?.trim() ?? null;
export function extractByLabel(raw) {
  const shopLines = raw.split('\n').filter(line => line.startsWith('店名：'));
  return shopLines.length === 1 ? shopLines[0].slice('店名：'.length).trim() || null : null;
}

export const cases=[{name:"店名が先",raw:"領収書（架空）\n店名：架空さくら商店\nレジ：試験レジA",expected:"架空さくら商店"},{name:"レジが先",raw:"領収書（架空）\nレジ：試験レジA\n店名：架空さくら商店",expected:"架空さくら商店"},{name:"店名なし",raw:"領収書（架空）\nレジ：試験レジD\n合計：200",expected:null},{name:"候補二つ",raw:"領収書（架空）\n店名：架空ミズキ屋\n店名：架空ヤマボウシ店",expected:null}];
export function compare(i){const c=cases[i];if(!c)throw new Error("例がありません");return {...c,position:extractByPosition(c.raw),label:extractByLabel(c.raw)};}
