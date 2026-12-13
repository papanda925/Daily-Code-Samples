'use strict';
(() => {
  const stage = document.getElementById('stage');
  const left = document.getElementById('before');
  const right = document.getElementById('after');
  const layout = document.getElementById('layout');
  const status = document.getElementById('status');
  const ratio = document.getElementById('ratio');
  const buttons = Array.from(document.querySelectorAll('[data-left]'));
  const MIN_PANEL = 168, MIN_STAGE = 520, GUTTER = 32;
  let instance = null, sizes = [50, 50];
  let preferStack = false, dragging = false, lastWidth = 0, initFailed = false;

  function showSizes(current) {
    const first = Math.round(current[0]);
    ratio.textContent = '旧版 ' + first + '% / 新版 ' + (100 - first) + '%';
  }
  function gutter(_index, direction) {
    const handle = document.createElement('div');
    handle.className = 'gutter gutter-' + direction;
    handle.setAttribute('aria-hidden', 'true');
    return handle;
  }
  function refresh() {
    if (dragging) return;
    const width = stage.clientWidth;
    const wide = width >= MIN_STAGE;
    const available = typeof window.Split === 'function' && !initFailed;

    if (wide && !preferStack && available) {
      stage.dataset.mode = 'side';
      if (!instance) {
        // 幅を計算するのは Split.js。CSS は横に並べる役割だけを持つ。
        try {
          instance = window.Split([left, right], {
            sizes, minSize: [MIN_PANEL, MIN_PANEL], gutterSize: GUTTER, gutter,
            snapOffset: 0,
            onDragStart: () => { dragging = true; },
            onDrag: showSizes,
            onDragEnd: current => {
              sizes = current;
              // Split.js がリスナーなどの掃除を終えてから、表示の切替を行う。
              queueMicrotask(() => {
                dragging = false;
                refresh();
                if (instance) status.textContent = '境界を調整しました。' + ratio.textContent;
              });
            }
          });
        } catch (_error) {
          // 初期化途中の見た目を残さず、読み比べられる縦並びへ戻す。
          initFailed = true;
          left.style.width = right.style.width = '';
          stage.querySelectorAll('.gutter').forEach(handle => handle.remove());
          refresh();
          return;
        }
      } else if (width !== lastWidth) {
        instance.setSizes(instance.getSizes());
      }
      sizes = instance.getSizes();
      showSizes(sizes);
      status.textContent = '左右比較。境界を動かすか、上の幅ボタンを選べます。';
    } else {
      if (instance) {
        sizes = instance.getSizes();
        instance.destroy();
        instance = null;
      }
      stage.dataset.mode = 'stack';
      ratio.textContent = '上下表示';
      status.textContent = !available ? 'Split.jsを利用できません。書類を上下に表示します。'
        : (!wide ? '横幅が足りないため上下に表示します。' : '上下に切り替えました。');
    }
    layout.disabled = !wide || !available;
    layout.textContent = instance ? '上下で読む' : '左右で比べる';
    buttons.forEach(button => { button.disabled = !instance; });
    lastWidth = width;
  }
  for (const button of buttons) button.addEventListener('click', () => {
    if (!instance || dragging) return;
    const first = Number(button.dataset.left);
    instance.setSizes([first, 100 - first]);
    sizes = instance.getSizes();
    showSizes(sizes);
    status.textContent = '幅を変更しました。' + ratio.textContent;
  });
  layout.addEventListener('click', () => {
    preferStack = !preferStack;
    refresh();
  });
  if ('ResizeObserver' in window) new ResizeObserver(refresh).observe(stage);
  else window.addEventListener('resize', refresh);
  refresh();
})();
