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
  select(0, false);
}

function setupZoom() {
  const dialog = document.getElementById('zoom');
  if (typeof dialog.showModal !== 'function') return;
  const picture = document.getElementById('zoom-img');
  const scroll = dialog.querySelector('.zoom-scroll');
  const title = document.getElementById('zoom-title');
  const original = document.getElementById('original');
  for (const link of document.querySelectorAll('[data-zoom]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      title.textContent = link.dataset.zoom + 'の実際の画面';
      picture.src = link.href;
      picture.alt = link.querySelector('img').alt;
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
      if (plan.value !== link.dataset.plan) {
        plan.value = link.dataset.plan;
        updateTerms();
      }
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

document.querySelectorAll('[data-switcher]').forEach(setupSwitcher);
setupZoom();
setupApplication();

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.dataset.animate = 'in';
      reveal.unobserve(entry.target);
    }
  }, {threshold: .13});
  document.querySelectorAll('.section-intro, .trust-inner, .booking-inner, .closing .wrap').forEach(node => reveal.observe(node));
}
