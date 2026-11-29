function setup(doc, raf, css) {
  const byId = id => doc.getElementById(id);
  const panes = [byId("auto"), byId("none")];
  const height = 48;
  function row(text) {
    const el = doc.createElement("div");
    el.className = "entry";
    el.textContent = text;
    return el;
  }
  let busy = false;
  function reset() {
    busy = false;
    byId("add").disabled = false;
    for (const pane of panes) {
      pane.replaceChildren(...Array.from({length:40}, (_,i)=>row("元の記録 " + (i+1))));
      pane.scrollTop = height * 9;
    }
    byId("result").textContent = "元の記録 10 が先頭になる位置に戻した。";
  }
  function add() {
    if (busy) return;
    busy = true;
    byId("add").disabled = true;
    const n = Number(byId("amount").value);
    const before = panes.map(p=>p.scrollTop);
    for (const pane of panes) {
      pane.prepend(...Array.from({length:n},(_,i)=>row("追加記録 " + (i+1))));
    }
    // 変更直後にレイアウトを強制せず、描画の機会を挟んで実測する。
    raf(()=>raf(()=>{
      byId("result").textContent = panes.map((p,i)=>
        (i===0?"auto":"none") + ": " + Math.round(before[i]) + " → " +
        Math.round(p.scrollTop) + " px（差 " + Math.round(p.scrollTop-before[i]) + " px）"
      ).join(" / ");
      busy = false;
      byId("add").disabled = false;
    }));
  }
  byId("support").textContent = css && css.supports("overflow-anchor","none") ?
    "CSS構文対応あり（補正の実動作は結果で確認）":"CSS構文対応なし、または確認不能";
  byId("reset").addEventListener("click",reset);
  byId("add").addEventListener("click",add);
  reset();
}
setup(document, requestAnimationFrame, globalThis.CSS);
