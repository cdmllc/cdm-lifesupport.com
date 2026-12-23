// 立体の図解：画面に入ったら再生、外れたら停止。「動きを止める」は同じ区画の図解をまとめて止める。
// 動きを減らす設定の人には静止画のまま見せる。
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window)) return;
  const groups = new Map();
  document.querySelectorAll('[data-connect3d]').forEach(box => {
    const area = box.closest('.connect3d-section') || box;
    if (!groups.has(area)) groups.set(area, {stopped: false, items: []});
    groups.get(area).items.push({box, video: box.querySelector('video'), seen: false});
  });
  groups.forEach((group, area) => {
    const button = area.querySelector('.connect3d-toggle');
    const update = () => {
      if (button) button.hidden = still.matches;
      group.items.forEach(({video, seen}) => {
        if (still.matches) { video.pause(); if (video.currentTime) video.load(); }
        else if (seen && !group.stopped) video.play().catch(() => {});
        else video.pause();
      });
    };
    group.items.forEach(item => new IntersectionObserver(([entry]) => { item.seen = entry.isIntersecting; update(); }, {threshold: .2}).observe(item.box));
    still.addEventListener('change', update);
    if (button) button.addEventListener('click', () => {
      group.stopped = !group.stopped;
      button.textContent = group.stopped ? '動かす' : '動きを止める';
      update();
    });
    update();
  });
})();
