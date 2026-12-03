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

function setupLightOffer() {
  const selector = document.querySelector('.billing-selector');
  const buttons = selector.querySelectorAll('[data-billing]');
  const apply = document.querySelector('[data-offer-period]');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const choice of buttons) {
        const selected = choice === button;
        choice.setAttribute('aria-pressed', String(selected));
        document.getElementById('light-' + choice.dataset.billing).hidden = !selected;
      }
      apply.dataset.offerPeriod = button.dataset.billing;
    });
  }
  selector.hidden = false;
  const promotion = document.querySelector('.founder-offer');
  promotion.hidden = Date.now() >= Date.parse(promotion.dataset.until);
}

function setupApplication() {
  const form = document.getElementById('application');
  if (typeof window.crypto?.randomUUID !== 'function') return;
  const fields = form.elements;
  const fallback = document.getElementById('form-fallback');
  const plan = fields.namedItem('plan');
  const seats = fields.namedItem('seats');
  const payment = fields.namedItem('payment');
  const requestId = fields.namedItem('id');
  const shown = fields.namedItem('shown');
  const total = document.getElementById('total');
  const breakdown = document.getElementById('breakdown');
  const minimum = document.getElementById('minimum');
  const cancel = document.getElementById('cancel');
  const fullCheck = document.getElementById('availability');
  const conditions = form.querySelectorAll('.conditions input[type=checkbox]');
  const submit = form.querySelector('button[type=submit]');
  const yen = amount => amount.toLocaleString('ja-JP') + '円';
  let sent = Boolean(history.state?.cdmSent);
  requestId.value = history.state?.cdmApplication || crypto.randomUUID();

  function saveAttempt() {
    try {
      // 再送時には同じ申込番号を使う。請求先や選択内容は履歴に書き込まない。
      history.replaceState({...history.state, cdmApplication: requestId.value, cdmSent: sent}, '');
    } catch { /* 履歴を利用できない環境でも現在のページ内では同じ番号を保持する。 */ }
  }
  function changedAfterSubmit() {
    if (sent) {
      sent = false;
      requestId.value = crypto.randomUUID();
      saveAttempt();
    }
  }
  function clearConsent() {
    for (const checkbox of conditions) checkbox.checked = false;
  }
  function render() {
    const tier = plan.selectedOptions[0].dataset;
    const full = tier.annual === 'false';
    for (const option of payment.options) option.disabled = full && option.value.startsWith('年');
    if (payment.selectedOptions[0].disabled) payment.selectedIndex = 0;
    seats.max = tier.max;
    const annual = payment.value.startsWith('年');
    const bank = payment.value.endsWith('銀行振込');
    fullCheck.required = full;
    document.getElementById('full-check').hidden = !full;
    document.getElementById('full-note').hidden = !full;
    document.getElementById('bank-note').hidden = !bank;
    document.getElementById('payment-help').textContent = bank
      ? '申込の確定後、合同会社CDMから振込用の請求書をお送りします。'
      : 'カード情報は次のStripe決済画面で入力します。';
    submit.firstChild.textContent = bank ? '申込を確定して振込請求書を依頼する ' : '申込を確定してカード決済へ進む ';
    const validSeats = seats.value !== '' && seats.validity.valid;
    submit.disabled = !validSeats;
    if (!validSeats) {
      total.textContent = '人数をご確認ください';
      breakdown.textContent = plan.value + 'の利用人数は1〜' + Number(tier.max).toLocaleString('ja-JP') + '名です。';
      minimum.textContent = '';
      cancel.textContent = '';
      shown.value = '';
      return;
    }
    const monthly = Number(tier.monthly) + Math.max(0, seats.valueAsNumber - Number(tier.included)) * 1100;
    const setup = Number(tier.setup);
    const months = Number(tier.min);
    const usage = monthly * (annual ? 10 : 1);
    const first = setup + usage;
    shown.value = String(first);
    const unit = document.createElement('span');
    unit.textContent = '円';
    total.replaceChildren(first.toLocaleString('ja-JP'), unit);
    breakdown.textContent = '初期費用 ' + yen(setup) + ' ＋ ' + (annual ? '年間利用料 ' : '初月利用料 ') + yen(usage);
    minimum.textContent = annual
      ? '契約期間12か月の合計 ' + yen(first) + '（利用料は10か月分）。'
      : '2か月目以降は月額' + yen(monthly) + '。最低' + months + 'か月の合計は' + yen(setup + monthly * months) + 'です。';
    cancel.textContent = annual
      ? '契約は12か月で、1年ごとに自動更新します。満了1か月前にご案内します。更新を希望されない場合は満了日までにお申し出ください。途中解約時に追加費用はかかりません。初期費用とお支払い済みの年間利用料は返金されません。'
      : '月払いの最低契約期間は' + months + 'か月です。決済日を基準に毎月請求します。解約はお申し出の翌月の請求日前日に適用されます。最低契約期間内に解約する場合も' + months + 'か月目までの利用料をお支払いいただきます。別途の解約金はありません。初期費用の返金と月額の日割り返金はありません。';
  }
  function updateTerms() {
    changedAfterSubmit();
    clearConsent();
    fullCheck.checked = false;
    render();
  }
  for (const field of [plan, payment, seats]) field.addEventListener('input', updateTerms);
  for (const field of [fields.namedItem('company'), fields.namedItem('email')]) {
    field.addEventListener('input', changedAfterSubmit);
  }
  for (const link of document.querySelectorAll('[data-plan]')) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const previous = [plan.value, payment.value, seats.value].join('|');
      plan.value = link.dataset.plan;
      if (link.hasAttribute('data-offer-period')) {
        // 料金欄に表示した1名分と支払期間を申込欄にも合わせる。
        const annual = link.dataset.offerPeriod === 'annual';
        if (!annual || !payment.value.startsWith('年')) payment.value = annual ? '年払い・Stripe' : '月払い・Stripe';
        seats.value = '1';
      }
      if (previous !== [plan.value, payment.value, seats.value].join('|')) updateTerms();
    });
  }
  form.addEventListener('submit', event => {
    if (!fields.namedItem('company').value.trim()) {
      event.preventDefault();
      const company = fields.namedItem('company');
      company.setCustomValidity('請求先の会社名または屋号をご入力ください。');
      company.reportValidity();
      company.setCustomValidity('');
      return;
    }
    sent = true;
    saveAttempt();
    submit.disabled = true;
  });
  window.addEventListener('pageshow', event => {
    // 戻る操作によるフォーム値の復元後にも、サーバーへ送る金額と画面を合わせる。
    clearConsent();
    fullCheck.checked = false;
    render();
    if (event.persisted) sent = Boolean(history.state?.cdmSent);
  });
  saveAttempt();
  render();
  fallback.hidden = true;
  form.hidden = false;
}

function setupExperience() {
  const example = document.getElementById('experience');
  const search = document.getElementById('sample-search');
  const people = Array.from(example.querySelectorAll('.sample-person'));
  const status = document.getElementById('sample-status');
  const copied = document.getElementById('copy-status');
  const normalize = text => text.normalize('NFKC').toLocaleLowerCase('ja').trim();

  function filterPeople() {
    const words = normalize(search.value).split(/\s+/).filter(Boolean);
    let count = 0;
    for (const person of people) {
      const terms = normalize(person.dataset.terms);
      person.hidden = !words.every(word => terms.includes(word));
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
      try {
        await navigator.clipboard.writeText(profile.textContent);
        copied.textContent = '紹介文をコピーしました。LINEなどに貼り付けられます。';
      } catch {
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
setupLightOffer();
setupApplication();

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
