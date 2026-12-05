// ラジオの選択と詳細へのリンクは、JavaScriptがなくても使える。
const cycle = document.querySelector('.cycle-control');
if (cycle) {
  const steps = [...cycle.querySelectorAll('.cycle-radio')];
  const play = cycle.querySelector('.cycle-play');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const beacon = cycle.querySelector('.cycle-beacon');
  let current = steps.findIndex(step=>step.checked);
  let angle = current * 90 - 45;
  const pointAt = index => {
    const diff = (index - current + steps.length) % steps.length;
    angle += (diff === 3 ? -1 : diff) * 90;
    current = index;
    beacon.style.setProperty('--cycle-angle',angle+'deg');
  };
  let timer;
  const stop = () => {
    clearTimeout(timer);
    cycle.classList.remove('is-playing');
    play.setAttribute('aria-pressed','false');
    play.querySelector('[data-play-label]').textContent = '一周再生';
    play.firstElementChild.textContent = '▶';
  };
  play.hidden = false;
  play.addEventListener('click', () => {
    if (cycle.classList.contains('is-playing')) {stop();return}
    cycle.classList.add('is-playing');
    play.setAttribute('aria-pressed','true');
    play.querySelector('[data-play-label]').textContent = '再生を停止';
    play.firstElementChild.textContent = 'Ⅱ';
    let index = steps.findIndex(step=>step.checked);
    let remaining = steps.length;
    const advance = () => {
      index = (index + 1) % steps.length;
      steps[index].checked = true;
      pointAt(index);
      if (--remaining === 0) stop();
      else timer = setTimeout(advance,3000);
    };
    timer = setTimeout(advance,3000);
  });
  cycle.addEventListener('input',()=>{stop();pointAt(steps.findIndex(step=>step.checked))});
  cycle.querySelectorAll('.cycle-point').forEach(point=>point.addEventListener('click',stop));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  motion.addEventListener('change',stop);
  window.addEventListener('pagehide',stop);
}
