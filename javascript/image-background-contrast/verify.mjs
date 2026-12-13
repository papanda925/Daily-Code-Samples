import assert from 'node:assert/strict';

const side = 9;
const masks = {
  cross: [[4,3],[3,4],[4,4],[5,4],[4,5]],
  corners: [[3,3],[5,3],[4,4],[3,5],[5,5]]
};

function makeImage(shape, background) {
  const pixels = Array(side * side).fill(background);
  for (const [x,y] of masks[shape]) pixels[y * side + x] = 0;
  return pixels;
}

function centroid(examples) {
  const frames = examples.map(entry => makeImage(...entry));
  return frames[0].map((_, i) => frames.reduce((sum, frame) => sum + frame[i], 0) / frames.length);
}

function decide(image, model) {
  const loss = ref => image.reduce((sum, v, i) => sum + (v - ref[i]) ** 2, 0);
  const cross = loss(model.cross), corners = loss(model.corners);
  return cross === corners ? 'tie' : cross < corners ? 'cross' : 'corners';
}

const biased = {
  cross: centroid([['cross',30]]),
  corners: centroid([['corners',220]])
};
const balanced = {
  cross: centroid([['cross',30], ['cross',220]]),
  corners: centroid([['corners',30], ['corners',220]])
};

const cases = [
  ['cross',40,'cross','cross'],
  ['cross',210,'corners','cross'],
  ['corners',40,'cross','corners'],
  ['corners',210,'corners','corners']
];

for (const [shape,bg,wantBiased,wantBalanced] of cases) {
  const frame = makeImage(shape,bg);
  const first = decide(frame,biased), second = decide(frame,balanced);
  assert.equal(first,wantBiased);
  assert.equal(second,wantBalanced);
  console.log(shape, bg, first, second);
}
const darkCross = makeImage('cross',40), lightCross = makeImage('cross',210);
assert.equal(masks.cross.every(([x,y]) => darkCross[y*side+x] === lightCross[y*side+x]), true);
assert.equal(darkCross.filter((v,i) => v !== lightCross[i]).length, 76);
assert.equal(decide(Array(81).fill(125), balanced), 'tie');
console.log('11 checks passed');
