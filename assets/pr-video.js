// PR動画：画面に入ったら音なしで自動再生（ループ）。「音を出して見る」で最初から音ありで再生し、操作バーを出す
(() => {
  const boxes = [...document.querySelectorAll('[data-pr-video]')];
  if (!boxes.length) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = 'IntersectionObserver' in window && !calm ? new IntersectionObserver(entries => {
    entries.forEach(({target, isIntersecting}) => {
      const video = target.querySelector('video');
      if (target.classList.contains('is-sound')) { if (!isIntersecting && !video.paused) video.pause(); return; }
      if (isIntersecting) video.play().catch(() => {}); else video.pause();
    });
  }, {threshold: .35}) : null;
  boxes.forEach(box => {
    const video = box.querySelector('video');
    const button = box.querySelector('.pr-video__sound');
    if (!video) return;
    video.muted = true;
    if (io) { video.preload = 'auto'; io.observe(box); }
    if (!button) return;
    button.addEventListener('click', () => {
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
