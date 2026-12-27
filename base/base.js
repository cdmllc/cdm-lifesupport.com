'use strict';

// 画面の切り替えはキーボードでも操作でき、スクリプトを切ると全項目を順に読める。
function setupSwitcher(group) {
  const tabs = Array.from(group.querySelectorAll('[data-tab]'));
  const panels = tabs.map(tab => document.getElementById(tab.dataset.tab));
  const menu = tabs[0].parentElement;
  menu.setAttribute('role', 'tablist');
  const vertical = group.dataset.switcher === 'journey' && matchMedia('(min-width: 751px)');
  function setOrientation() {
    menu.setAttribute('aria-orientation', vertical && vertical.matches ? 'vertical' : 'horizontal');
  }
  setOrientation();
  if (vertical) vertical.addEventListener('change', setOrientation);
  function select(index, moveFocus) {
    tabs.forEach((tab, position) => {
      const active = position === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[position].hidden = !active;
    });
    if (moveFocus) tabs[index].focus();
  }
  tabs.forEach((tab, index) => {
    const panel = panels[index];
    tab.setAttribute('role', 'tab');
    tab.id = 'tab-' + panel.id;
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    tab.addEventListener('click', () => select(index, false));
    // 同じ場所へのリンクをもう一度選んだときも、移動前に対象の画面を表示する。
    for (const link of document.querySelectorAll('a[href="#' + panel.id + '"]')) {
      link.addEventListener('click', event => {
        if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) select(index, false);
      });
    }
    tab.addEventListener('keydown', event => {
      const upright = menu.getAttribute('aria-orientation') === 'vertical';
      const previous = upright ? 'ArrowUp' : 'ArrowLeft';
      const next = upright ? 'ArrowDown' : 'ArrowRight';
      let target;
      if (event.key === previous) target = (index - 1 + tabs.length) % tabs.length;
      if (event.key === next) target = (index + 1) % tabs.length;
      if (event.key === 'Home') target = 0;
      if (event.key === 'End') target = tabs.length - 1;
      if (target === undefined) return;
      event.preventDefault();
      select(target, true);
    });
  });
  group.dataset.enhanced = '';
  function selectLinkedPanel() {
    const index = panels.findIndex(panel => '#' + panel.id === location.hash);
    if (index < 0) return false;
    select(index, false);
    requestAnimationFrame(() => panels[index].scrollIntoView({block: 'start', behavior: 'instant'}));
    return true;
  }
  if (!selectLinkedPanel()) select(0, false);
  window.addEventListener('hashchange', selectLinkedPanel);
}

function setupZoom() {
  const dialog = document.getElementById('zoom');
  if (typeof dialog.showModal !== 'function') return;
  const picture = document.getElementById('zoom-img');
  const scroll = dialog.querySelector('.zoom-scroll');
  const title = document.getElementById('zoom-title');
  const original = document.getElementById('original');
  const source = document.getElementById('zoom-source');
  for (const link of document.querySelectorAll('[data-zoom]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      title.textContent = link.dataset.zoom + 'の実際の画面';
      picture.src = link.href;
      picture.alt = link.dataset.alt || link.querySelector('img').alt;
      source.textContent = link.dataset.source || '公開デモの架空データです。';
      original.href = link.href;
      dialog.showModal();
      scroll.scrollTo(0, 0);
    });
  }
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
}

function setupExperience() {
  const example = document.getElementById('experience');
  const search = document.getElementById('sample-search');
  const people = Array.from(example.querySelectorAll('.sample-person'));
  const status = document.getElementById('sample-status');
  const copied = document.getElementById('copy-status');
  let copyAttempt = 0;
  const normalize = text => text.normalize('NFKC').toLocaleLowerCase('ja').trim();

  function filterPeople() {
    copyAttempt++;
    const words = normalize(search.value).split(/\s+/).filter(Boolean);
    let count = 0;
    for (const person of people) {
      const terms = normalize(person.dataset.terms);
      person.hidden = !words.every(word => terms.includes(word));
      person.removeAttribute('data-copied');
      if (!person.hidden) count++;
    }
    status.textContent = count ? '紹介できる人　' + count + '人' : '該当する人がいません。別の相談内容で探せます。';
    copied.textContent = '';
  }
  search.addEventListener('input', filterPeople);
  for (const suggestion of example.querySelectorAll('[data-query]')) {
    suggestion.addEventListener('click', () => {
      search.value = suggestion.dataset.query;
      filterPeople();
    });
  }
  for (const person of people) {
    const profile = person.querySelector('.sample-intro');
    person.querySelector('.copy-profile').addEventListener('click', async () => {
      const attempt = ++copyAttempt;
      for (const row of people) row.removeAttribute('data-copied');
      try {
        await navigator.clipboard.writeText(profile.textContent);
        if (attempt !== copyAttempt) return;
        person.dataset.copied = '';
        copied.textContent = '紹介文をコピーしました。LINEなどに貼り付けられます。';
      } catch {
        if (attempt !== copyAttempt) return;
        profile.focus();
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(profile);
        selection.removeAllRanges();
        selection.addRange(range);
        copied.textContent = '紹介文を選択しました。端末のコピー操作でお使いください。';
      }
    });
  }
  const target = document.getElementById('sample-target');
  const unit = document.getElementById('sample-unit');
  const meetingRate = document.getElementById('sample-meeting');
  const winRate = document.getElementById('sample-close');
  function calculate() {
    const roundUp = value => Math.ceil(value - 1e-9);
    const wins = roundUp(Number(target.value) / Number(unit.value));
    const proposals = roundUp(wins * 100 / Number(winRate.value));
    const meetings = roundUp(proposals * 100 / Number(meetingRate.value));
    document.getElementById('sample-needed').textContent = meetings;
    document.getElementById('sample-meetings').textContent = meetings;
    document.getElementById('sample-proposals').textContent = proposals;
    document.getElementById('sample-wins').textContent = wins;
  }
  for (const input of [target, unit, meetingRate, winRate]) input.addEventListener('change', calculate);
  example.querySelectorAll('[data-dynamic]').forEach(el => { el.hidden = false; });
  filterPeople();
  calculate();
}

document.querySelectorAll('[data-switcher]').forEach(setupSwitcher);
setupExperience();
setupZoom();
// 期限が来たら、開いたままのページや「戻る」で開き直したページからも特典を消す。
const promotion = document.querySelector('.founder-offer');
let promotionTimer;
function updatePromotion() {
  clearTimeout(promotionTimer);
  const rest = Date.parse(promotion.dataset.until) - Date.now();
  promotion.hidden = rest <= 0;
  if (rest > 0) promotionTimer = setTimeout(updatePromotion, Math.min(rest, 60000));
}
updatePromotion();
document.addEventListener('visibilitychange', updatePromotion);
window.addEventListener('pageshow', updatePromotion);

function openBookmarkedApplication() {
  if (location.hash === '#apply') location.replace('./apply/');
}
openBookmarkedApplication();
window.addEventListener('hashchange', openBookmarkedApplication);

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.dataset.animate = 'in';
      reveal.unobserve(entry.target);
    }
  }, {threshold: .13});
  document.querySelectorAll('.section-intro, .integration-card, .light-offer, .trust-inner, .booking-inner, .closing .wrap').forEach(node => reveal.observe(node));
}
