// PR動画：近づくまで読み込まない。画面に入ったら音なしで自動再生（ループ）。丸いボタンで一時停止できる。
// 「音を出して見る」で最初から音ありで再生し、操作バーを出す
(() => {
  const boxes = [...document.querySelectorAll('[data-pr-video]')];
  if (!boxes.length) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = 'IntersectionObserver' in window && !calm ? new IntersectionObserver(entries => {
    entries.forEach(({target, isIntersecting}) => {
      const video = target.querySelector('video');
      if (target.classList.contains('is-sound')) { if (!isIntersecting && !video.paused) video.pause(); return; }
      if (isIntersecting && !target.classList.contains('is-stopped')) video.play().catch(() => {}); else video.pause();
    });
  }, {threshold: .35}) : null;
  const icon = stopped => stopped
    ? '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>';
  boxes.forEach(box => {
    const video = box.querySelector('video');
    const button = box.querySelector('.pr-video__sound');
    if (!video) return;
    video.muted = true;
    if (io) io.observe(box);
    if (!button) return;
    const stop = document.createElement('button');
    stop.type = 'button';
    stop.className = 'pr-video__stop';
    const draw = () => {
      const stopped = video.paused;
      stop.innerHTML = icon(stopped);
      stop.setAttribute('aria-label', stopped ? '動画を再生する' : '動画を一時停止する');
    };
    stop.addEventListener('click', () => {
      const stopped = !video.paused;
      box.classList.toggle('is-stopped', stopped);
      if (stopped) video.pause(); else video.play().catch(() => {});
    });
    video.addEventListener('play', draw);
    video.addEventListener('pause', draw);
    draw();
    box.append(stop);
    button.addEventListener('click', () => {
      box.classList.remove('is-stopped');
      box.classList.add('is-sound');
      video.loop = false;
      video.muted = false;
      video.controls = true;
      video.currentTime = 0;
      video.play().catch(() => {});
      if (typeof window.gtag === 'function') window.gtag('event', 'video_play', {video_name: box.dataset.prVideo});
    });
  });
})();
