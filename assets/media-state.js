// 読み込み中だけ画像の位置にスケルトンを表示する。
for (const frame of document.querySelectorAll('[data-media-frame]')) {
  const image = frame.querySelector('img');
  if (!image) continue;
  const finish = () => {
    frame.removeAttribute('aria-busy');
    frame.toggleAttribute('data-media-failed', image.naturalWidth === 0);
  };
  if (image.complete) {
    finish();
  } else {
    image.addEventListener('load', finish, { once: true });
    image.addEventListener('error', finish, { once: true });
    frame.setAttribute('aria-busy', 'true');
  }
}
