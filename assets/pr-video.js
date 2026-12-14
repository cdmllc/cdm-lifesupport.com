// PR動画：再生ボタンを押したら音ありで再生し、操作バーを出す
document.querySelectorAll('[data-pr-video]').forEach(box => {
  const video = box.querySelector('video');
  const button = box.querySelector('.pr-video__play');
  if (!video || !button) return;
  button.addEventListener('click', () => {
    box.classList.add('is-playing');
    video.controls = true;
    video.play().catch(() => {});
    if (typeof window.gtag === 'function') window.gtag('event', 'video_play', {video_name: box.dataset.prVideo});
  });
});
