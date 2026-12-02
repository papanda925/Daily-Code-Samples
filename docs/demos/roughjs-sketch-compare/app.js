function drawSketch(api, svg, value) {
  // 乱数の種を固定し、線の揺れだけを比較する。
  const options = {roughness: value, seed: 42, stroke: "#245487", strokeWidth: 2, fill: "#dceafb", fillStyle: "solid"};
  const rc = api.svg(svg);
  svg.replaceChildren(rc.rectangle(20, 20, 130, 100, options), rc.circle(245, 70, 100, options));
}
const svg = document.querySelector("#sketch");
const range = document.querySelector("#roughness");
const output = document.querySelector("#value");
const status = document.querySelector("#status");
function render() {
  output.textContent = range.value;
  if (!globalThis.rough) {
    status.textContent = "ライブラリを読み込めません。通信を確認して再読み込みしてください。";
    return;
  }
  try {
    drawSketch(globalThis.rough, svg, Number(range.value));
    status.textContent = "描画更新：roughness = " + range.value;
  } catch (error) {
    status.textContent = "描画エラー。開発者ツールで確認してください。";
    console.error(error);
  }
}
range.addEventListener("input", render);
document.querySelector("#reset").addEventListener("click", () => { range.value = "1"; render(); });
render();
