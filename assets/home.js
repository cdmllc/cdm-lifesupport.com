// 事例は読者の操作で切り替える。スワイプ、ボタン、キーボードで同じ位置を示す。
const track = document.querySelector('.stories-track');
if (track) {
  const slides = [...track.querySelectorAll('.story-slide')];
  const tools = track.nextElementSibling;
  const counter = tools.querySelector('.story-position');
  const buttons = [...tools.querySelectorAll('[data-story-step]')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let requested = null;
  let frame = 0;

  function left(index) {
    return slides[index].offsetLeft - slides[0].offsetLeft;
  }

  function showPosition() {
    frame = 0;
    const index = slides.reduce((nearest, _, i) =>
      Math.abs(left(i) - track.scrollLeft) < Math.abs(left(nearest) - track.scrollLeft) ? i : nearest, 0);
    active = index;
    if (requested !== null && Math.abs(left(requested) - track.scrollLeft) < 2) requested = null;
    const label = (index + 1) + ' / ' + slides.length;
    if (counter.textContent !== label) counter.textContent = label;
    buttons[0].setAttribute('aria-disabled', String(index === 0));
    buttons[1].setAttribute('aria-disabled', String(index === slides.length - 1));
    slides.forEach((slide, i) => {
      for (const link of slide.querySelectorAll('a')) link.tabIndex = i === active ? 0 : -1;
    });
  }

  function go(index) {
    requested = Math.min(Math.max(index, 0), slides.length - 1);
    track.scrollTo({ left: left(requested), behavior: reduced.matches ? 'instant' : 'smooth' });
    if (document.activeElement.closest('.story-slide')) track.focus({preventScroll:true});
  }

  tools.hidden = false;
  buttons.forEach(button => button.addEventListener('click', () => {
    go((requested ?? active) + Number(button.dataset.storyStep));
  }));
  track.parentElement.addEventListener('keydown', event => {
    const at = requested ?? active;
    const targets = {ArrowLeft:at - 1, ArrowRight:at + 1, Home:0, End:slides.length - 1};
    if (!(event.key in targets) || event.altKey || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    go(targets[event.key]);
  });
  track.addEventListener('pointerdown', () => { requested = null; }, {passive:true});
  track.addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(showPosition);
  }, {passive:true});
  new ResizeObserver(() => {
    track.scrollTo({left:left(requested ?? active),behavior:'instant'});
    showPosition();
  }).observe(track);
  showPosition();
}
