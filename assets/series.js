const series = document.querySelector('[data-series]');
if (series) {
  const tabs = [...series.querySelectorAll('[data-series-select]')];
  const panels = [...series.querySelectorAll('[data-series-panel]')];
  const stage = series.querySelector('.series-stage');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let visible = !('IntersectionObserver' in window);
  let manualAnimation = true;
  const frames = panels.map(panel => panel.querySelector('[data-motion-src]'));
  const connection = navigator.connection;
  const economical = connection?.saveData || ['slow-2g','2g'].includes(connection?.effectiveType);

  function syncMotion() {
    const canMove = !motion.matches && !economical && visible && !document.hidden;
    frames.forEach((frame, i) => {
      if (!frame) return;
      let film = frame.querySelector('video');
      if (!canMove || i !== active || !manualAnimation) {
        if (film) {
          film.pause();
          if (i !== active || motion.matches) film.classList.remove('has-frame');
        }
        return;
      }
      if (!frame.querySelector('img').complete) return;
      if (!film) {
        film = document.createElement('video');
        film.className = 'series-art';
        film.setAttribute('aria-hidden','true');
        film.muted = true;
        film.playsInline = true;
        film.addEventListener('playing', () => film.classList.add('has-frame'));
        film.addEventListener('error', () => film.classList.remove('has-frame'));
        film.addEventListener('ended', () => { if (i === active) manualAnimation = false; });
        film.src = frame.dataset.motionSrc;
        frame.append(film);
      }
      film.loop = false;
      if (film.paused && !film.error) film.play().catch(() => {});
    });
  }

  function select(index, animateOnce = false) {
    manualAnimation = animateOnce;
    const film = frames[index]?.querySelector('video');
    if (active !== index && film?.readyState) film.currentTime = 0;
    active = index;
    tabs.forEach((tab, i) => {
      const current = i === index;
      tab.dataset.preview = String(current);
      panels[i].hidden = !current;
      panels[i].classList.toggle('is-entering', current);
    });
    syncMotion();
  }

  for (const frame of frames.filter(Boolean)) {
    const img = frame.querySelector('img');
    if (!img.complete) {
      img.addEventListener('load', syncMotion, {once:true});
      img.addEventListener('error', syncMotion, {once:true});
    }
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('focus', () => select(i, true));
    tab.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') select(i, true);
    });
  });
  motion.addEventListener('change', syncMotion);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncMotion();
    }).observe(stage);
  }
  document.addEventListener('visibilitychange', syncMotion);
  // 画像の横スワイプで切り替え、縦スクロールや拡大操作はブラウザーに任せる。
  let swipe = null;
  stage.addEventListener('pointerdown', event => {
    if (!event.isPrimary) { swipe = null; return; }
    if (event.pointerType === 'mouse' || !event.target.closest('.series-crop')) return;
    swipe = {id:event.pointerId, x:event.clientX, y:event.clientY};
  });
  stage.addEventListener('pointercancel', () => { swipe = null; });
  stage.addEventListener('pointerup', event => {
    if (!swipe || event.pointerId !== swipe.id) return;
    const dx = event.clientX - swipe.x;
    const dy = event.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    select((active + (dx < 0 ? 1 : -1) + tabs.length) % tabs.length, true);
  });
  stage.addEventListener('pointermove', event => {
    if (motion.matches || event.pointerType !== 'mouse') return;
    const bounds = stage.getBoundingClientRect();
    stage.style.setProperty('--art-x', ((event.clientX-bounds.left)/bounds.width-.5)*10+'px');
    stage.style.setProperty('--art-y', ((event.clientY-bounds.top)/bounds.height-.5)*8+'px');
  });
  stage.addEventListener('pointerleave', () => {
    stage.style.removeProperty('--art-x');
    stage.style.removeProperty('--art-y');
  });
  select(0, true);
}
