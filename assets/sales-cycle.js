// 項目の選択とリンクは標準のHTMLで使える。映像と一周再生だけを拡張する。
const cycle = document.querySelector('.cycle-control');
if (cycle) {
  const steps = [...cycle.querySelectorAll('.cycle-radio')];
  const play = cycle.querySelector('.cycle-play');
  const motionButton = cycle.querySelector('.cycle-motion');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const beacon = cycle.querySelector('.cycle-beacon');
  let current = steps.findIndex(step => step.checked);
  let angle = current * 90 - 45;
  let timer;
  let paused = false;
  let inView = true;

  function pointAt(index) {
    const diff = (index - current + steps.length) % steps.length;
    angle += (diff === steps.length - 1 ? -1 : diff) * 90;
    current = index;
    beacon.style.setProperty('--cycle-angle', angle + 'deg');
  }

  function showTourState(playing) {
    play.setAttribute('aria-pressed', String(playing));
    play.querySelector('[data-play-label]').textContent = playing ? '一周再生を停止' : '一周再生';
    play.firstElementChild.textContent = playing ? 'Ⅱ' : '▶';
  }

  function stopTour() {
    clearTimeout(timer);
    showTourState(false);
  }

  function syncMotion() {
    motionButton.hidden = motion.matches;
    cycle.dataset.motion = paused || motion.matches || document.hidden || !inView ? 'paused' : 'running';
    motionButton.querySelector('[data-motion-label]').textContent = paused ? '動きを再開' : '動きを止める';
    motionButton.firstElementChild.textContent = paused ? '▶' : 'Ⅱ';
  }

  play.hidden = false;
  syncMotion();
  motionButton.addEventListener('click', () => {
    paused = !paused;
    if (paused) stopTour();
    syncMotion();
  });
  play.addEventListener('click', () => {
    if (play.getAttribute('aria-pressed') === 'true') {
      stopTour();
      return;
    }
    showTourState(true);
    let remaining = steps.length;
    function advance() {
      const index = (current + 1) % steps.length;
      steps[index].checked = true;
      pointAt(index);
      if (--remaining > 0) timer = setTimeout(advance, 3000);
      else stopTour();
    }
    timer = setTimeout(advance, 3000);
  });

  cycle.addEventListener('input', () => {
    stopTour();
    pointAt(steps.findIndex(step => step.checked));
  });
  cycle.querySelectorAll('.cycle-point').forEach(point => point.addEventListener('click', stopTour));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) stopTour();
      syncMotion();
    });
    observer.observe(cycle.querySelector('.cycle-figure'));
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopTour();
    syncMotion();
  });
  motion.addEventListener('change', () => {
    stopTour();
    syncMotion();
  });
  window.addEventListener('pagehide', stopTour);
  window.addEventListener('pageshow', syncMotion);
}
