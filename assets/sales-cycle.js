// 説明を読む時間と、次のサービスへ光を渡す時間を分ける。
const cycle = document.querySelector('.cycle-control');
if (cycle) {
  const stages = [...cycle.querySelectorAll('.cycle-radio')];
  const figure = cycle.querySelector('.cycle-figure');
  const points = [...figure.querySelectorAll('.cycle-point')];
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const readMs = 3500;
  const travelMs = 1150;
  figure.style.setProperty('--travel-time', travelMs + 'ms');

  let timer;
  let destination;
  let visible = !('IntersectionObserver' in window);
  let reading = false;
  let overLink = false;

  function reset() {
    window.clearTimeout(timer);
    figure.classList.remove('is-transferring');
    destination?.classList.remove('is-receiving');
    destination = undefined;
  }

  function depart() {
    const current = stages.findIndex(stage => stage.checked);
    const next = (current + 1) % stages.length;
    destination = points[next];
    destination.classList.add('is-receiving');
    figure.classList.add('is-transferring');
    timer = window.setTimeout(() => {
      stages[next].checked = true;
      sync();
    }, travelMs);
  }

  function sync() {
    reset();
    const running = visible && !document.hidden && !motion.matches && !reading && !overLink;
    cycle.dataset.motion = running ? 'running' : 'paused';
    if (running) timer = window.setTimeout(depart, readMs);
  }

  // 選んだサービスは、利用者が図や説明の外へ移るまで読み続けられる。
  function hold() {
    reading = true;
    sync();
  }
  cycle.addEventListener('focusin', hold);
  cycle.addEventListener('change', hold);
  cycle.addEventListener('click', event => {
    if (event.target.closest('.cycle-point, .cycle-radio')) hold();
  });
  cycle.addEventListener('focusout', event => {
    if (cycle.contains(event.relatedTarget)) return;
    reading = false;
    sync();
  });
  document.addEventListener('pointerdown', event => {
    if (reading && !cycle.contains(event.target)) {
      reading = false;
      sync();
    }
  });
  cycle.querySelectorAll('.cycle-link').forEach(link => {
    link.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse') return;
      overLink = true;
      sync();
    });
    link.addEventListener('pointerleave', () => {
      if (!overLink) return;
      overLink = false;
      sync();
    });
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(figure);
  }
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
  window.addEventListener('pagehide', reset);
  window.addEventListener('pageshow', sync);
  sync();
}
