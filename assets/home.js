// 支援事例が見えている間だけ、1件ずつ自動で送る。
const track = document.querySelector('.stories-track');
if (track) {
  const slides = [...track.querySelectorAll('.story-slide')];
  const gallery = track.parentElement;
  const chapters = gallery.querySelector('.story-chapters');
  const choices = [...chapters.querySelectorAll('button')];
  const tools = track.nextElementSibling;
  const counter = tools.querySelector('.story-position');
  const buttons = [...tools.querySelectorAll('[data-story-step]')];
  const playback = tools.querySelector('[data-story-playback]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const readingTime = 8000;
  let active = -1;
  let requested = null;
  let frame = 0;
  let timer;
  let inView = false;
  let paused = reduced.matches;
  let touching = false;

  function schedule() {
    clearTimeout(timer);
    const focus = document.activeElement;
    const readingLink = track.querySelector('a:focus, a:hover');
    const usingKeyboard = focus !== playback && gallery.contains(focus) && focus.matches(':focus-visible');
    if (paused || !inView || document.hidden || touching || readingLink || usingKeyboard) return;
    timer = setTimeout(() => go((active + 1) % slides.length, true), readingTime);
  }

  function setPaused(value) {
    paused = value;
    playback.toggleAttribute('data-paused', paused);
    const label = paused ? '事例の自動送りを再生' : '事例の自動送りを一時停止';
    playback.setAttribute('aria-label', label);
    playback.title = label;
    schedule();
  }

  function left(index) {
    return slides[index].offsetLeft - slides[0].offsetLeft;
  }

  function showPosition() {
    frame = 0;
    const index = slides.reduce((nearest, _, i) =>
      Math.abs(left(i) - track.scrollLeft) < Math.abs(left(nearest) - track.scrollLeft) ? i : nearest, 0);
    if (requested !== null && Math.abs(left(requested) - track.scrollLeft) < 2) requested = null;
    if (requested !== null || index === active) return;
    active = index;
    const label = (index + 1) + ' / ' + slides.length;
    if (counter.textContent !== label) counter.textContent = label;
    buttons[0].setAttribute('aria-disabled', String(index === 0));
    buttons[1].setAttribute('aria-disabled', String(index === slides.length - 1));
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-current', i === active);
      if (i === active) choices[i].setAttribute('aria-current', 'true');
      else choices[i].removeAttribute('aria-current');
      for (const link of slide.querySelectorAll('a')) link.tabIndex = i === active ? 0 : -1;
    });
  }

  function go(index, automatic = false) {
    counter.setAttribute('aria-live', automatic ? 'off' : 'polite');
    requested = Math.min(Math.max(index, 0), slides.length - 1);
    const loop = automatic && requested === 0;
    track.scrollTo({left:left(requested), behavior:reduced.matches || loop ? 'instant' : 'smooth'});
    if (loop && !reduced.matches) track.animate([{opacity:.6}, {opacity:1}], {duration:300});
    if (!automatic && track.contains(document.activeElement)) track.focus({preventScroll:true});
    showPosition();
    schedule();
  }

  chapters.hidden = false;
  tools.hidden = false;
  setPaused(paused);
  playback.addEventListener('click', () => setPaused(!paused));
  choices.forEach(button => button.addEventListener('click', () => go(Number(button.dataset.storyTo))));
  buttons.forEach(button => button.addEventListener('click', () => {
    go((requested ?? active) + Number(button.dataset.storyStep));
  }));
  gallery.addEventListener('keydown', event => {
    const at = requested ?? active;
    const targets = {ArrowLeft:at - 1, ArrowRight:at + 1, Home:0, End:slides.length - 1};
    if (!(event.key in targets) || event.altKey || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    go(targets[event.key]);
    if (chapters.contains(event.target)) choices[requested ?? active].focus({preventScroll:true});
  });
  function startManualScroll() {
    requested = null;
    counter.setAttribute('aria-live', 'polite');
    schedule();
  }
  track.addEventListener('pointerdown', () => {
    touching = true;
    startManualScroll();
  }, {passive:true});
  function release() {
    if (!touching) return;
    touching = false;
    schedule();
  }
  window.addEventListener('pointerup', release, {passive:true});
  window.addEventListener('pointercancel', release, {passive:true});
  track.addEventListener('wheel', startManualScroll, {passive:true});
  track.addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(showPosition);
    schedule();
  }, {passive:true});
  gallery.addEventListener('focusin', schedule);
  gallery.addEventListener('focusout', () => queueMicrotask(schedule));
  for (const link of track.querySelectorAll('a')) {
    link.addEventListener('pointerenter', schedule);
    link.addEventListener('pointerleave', schedule);
  }
  reduced.addEventListener('change', () => { if (reduced.matches) setPaused(true); });
  document.addEventListener('visibilitychange', schedule);
  showPosition();
  new ResizeObserver(() => {
    track.scrollTo({left:left(requested ?? active),behavior:'instant'});
    showPosition();
  }).observe(track);
  const entrance = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting && entry.intersectionRatio >= .2;
    if (inView) gallery.dataset.inView = '';
    schedule();
  }, {threshold:[0,.2]});
  gallery.dataset.storyReady = '';
  entrance.observe(track);
}

// スクロール量に応じて背景だけを少し遅らせ、奥行きを残す。
(() => {
  const hero = document.querySelector('[data-opening]');
  if (!hero) return;
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  function paint() {
    frame = 0;
    const depth = media.matches ? 0 : Math.min(Math.max(-hero.getBoundingClientRect().top / hero.offsetHeight, 0), 1);
    hero.style.setProperty('--scene-shift', (depth * 55).toFixed(2) + 'px');
    hero.style.setProperty('--scene-scale', (1 + depth * .075).toFixed(3));
  }
  function moved() { if (!frame) frame = requestAnimationFrame(paint); }
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      window.addEventListener('scroll', moved, {passive:true});
      moved();
    } else window.removeEventListener('scroll', moved);
  });
  observer.observe(hero);
  media.addEventListener('change', moved);
})();
