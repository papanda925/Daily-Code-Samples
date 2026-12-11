(() => {
  "use strict";
  const byId = id => document.getElementById(id);
  const map = byId("map");
  const result = byId("result");
  const move = byId("move");
  const points = [[65, 50], [280, 50], [265, 180], [70, 150]];
  const labels = ["A", "B", "C", "D"];
  const isOuterSide = (a, b) => b - a === 1 || (a === 0 && b === 3);
  const svgNS = "http://www.w3.org/2000/svg";

  // 四角形の外側と区別するため、同じ辺は点番号の小さい順で一度だけ数える。
  function measure(coords) {
    const {triangles} = Delaunator.from(coords);
    const edges = new Map();
    for (let i = 0; i < triangles.length; i += 3) {
      const [a,b,c] = triangles.slice(i, i+3);
      for (const [u,v] of [[a,b],[b,c],[c,a]]) {
        const pair = [Math.min(u,v), Math.max(u,v)];
        edges.set(pair.join("-"), pair);
      }
    }
    const inside = [...edges.values()].filter(([a,b]) => !isOuterSide(a,b));
    return {edges, inside, count: triangles.length / 3};
  }
  const node = (tag, attrs, label) => {
    const el = document.createElementNS(svgNS, tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, String(value));
    if (label) el.textContent = label;
    map.append(el);
  };
  let moved = false;
  function draw() {
    // Dの縦位置だけを変え、A・B・C、表示範囲、計算方法をそろえる。
    const coords = points.map(p => p.slice());
    if (moved) coords[3][1] = 213;
    const m = measure(coords);
    map.replaceChildren();
    for (const [a,b] of m.edges.values()) {
      const [[x1,y1],[x2,y2]] = [coords[a],coords[b]];
      node("line", {x1,y1,x2,y2,class: isOuterSide(a,b) ? "outer" : "diagonal"});
    }
    for (const [i,[cx,cy]] of coords.entries()) {
      node("circle",{cx,cy,r:7,class:i===3?"moving":"fixed"});
      node("text",{x:cx+12,y:cy+4}, labels[i]);
    }
    const inside = m.inside.map(pair => pair.map(i => labels[i]).join("–")).join("、");
    result.textContent = `${moved ? "移動後" : "移動前"}：対角線 ${inside || "なし"} ／ 三角形 ${m.count} 個`;
    move.textContent = moved ? "Dを元に戻す" : "Dを下へ動かす";
  }
  if (typeof globalThis.Delaunator !== "function") {
    result.textContent = "同梱ライブラリを読み込めません。READMEのファイル構成を確認してください。";
    return;
  }
  try {
    draw();
    move.disabled = false;
    move.addEventListener("click", () => {
      try { moved = !moved; draw(); }
      catch { result.textContent = "図を計算できません。再読込してやり直してください。"; move.disabled = true; }
    });
  } catch { result.textContent = "図を計算できません。READMEの条件を確認してください。"; }
})();
