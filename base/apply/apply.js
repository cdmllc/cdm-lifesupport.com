'use strict';

function setupApplication() {
  const form = document.getElementById('application');
  if (typeof window.crypto?.randomUUID !== 'function') return;
  const fields = form.elements;
  const fallback = document.getElementById('form-fallback');
  const plan = fields.namedItem('plan');
  const seats = fields.namedItem('seats');
  const payment = fields.namedItem('payment');
  const line = fields.namedItem('line');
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
    for (const option of payment.options) option.disabled = full && !option.value.startsWith('月');
    if (payment.selectedOptions[0].disabled) payment.selectedIndex = 0;
    seats.max = tier.max;
    const two = payment.value === '2年一括・Stripe';
    const annual = two || payment.value.startsWith('年');
    document.getElementById('line-box').hidden = !two;
    if (!two) line.checked = false;
    document.getElementById('renew-terms').hidden = !annual;
    document.getElementById('terms-label').textContent = annual
      ? '契約期間・自動更新・更新時の請求額と支払方法・解約条件を確認し、同意します。'
      : '契約期間と上記の途中解約条件を確認し、同意します。';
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
    const setup = two ? 0 : Number(tier.setup);
    const months = Number(tier.min);
    const usage = monthly * (two ? 18 : annual ? 10 : 1);
    const lineUsage = two && line.checked ? 2200 * 18 : 0;
    const first = setup + usage + lineUsage;
    if (!bank && first > 99999999) {
      submit.disabled = true;
      shown.value = minimum.textContent = cancel.textContent = '';
      total.textContent = '人数をご確認ください';
      breakdown.textContent = 'カード決済の上限を超えています。担当者へご相談ください。';
      return;
    }
    shown.value = String(first);
    const unit = document.createElement('span');
    unit.textContent = '円';
    total.replaceChildren(first.toLocaleString('ja-JP'), unit);
    breakdown.textContent = '初期費用 ' + yen(setup) + ' ＋ ' + (two ? '2年利用料 ' : annual ? '年間利用料 ' : '初月利用料 ') + yen(usage) + (lineUsage ? ' ＋ LINE通知 ' + yen(lineUsage) : '');
    minimum.textContent = two
      ? '初期費用0円。24か月のうち6か月分無料。追加人数・LINE通知も18か月分です。'
      : annual
      ? '契約期間12か月の合計 ' + yen(first) + '（利用料は10か月分）。'
      : '2か月目以降は月額' + yen(monthly) + '。最低' + months + 'か月の合計は' + yen(setup + monthly * months) + 'です。';
    cancel.textContent = annual
      ? (two?'2年一括は24か月':'年払いは12か月')+'の契約です。満了1か月前にご案内します。満了日までに更新停止のご連絡（ceo@cdm-lifesupport.com）がない場合、同じ条件で'+(two?'24':'12')+'か月ごとに自動更新し、'+yen(usage+lineUsage)+(bank?'を請求書でご請求します。':'を同じカードで一括決済します。')+'途中解約の追加費用はありません。初期費用とお支払い済みの利用料は返金されません。'
      : '月払いの最低契約期間は' + months + 'か月です。決済日を基準に毎月請求します。解約はお申し出の翌月の請求日前日に適用されます。最低契約期間内に解約する場合も' + months + 'か月目までの利用料をお支払いいただきます。別途の解約金はありません。初期費用の返金と月額の日割り返金はありません。';
  }
  function updateTerms() {
    changedAfterSubmit();
    clearConsent();
    fullCheck.checked = false;
    render();
  }
  for (const field of [plan, payment, seats, line]) field.addEventListener('input', updateTerms);
  for (const field of [fields.namedItem('company'), fields.namedItem('email')]) {
    field.addEventListener('input', changedAfterSubmit);
  }
  const requestedPlan = new URLSearchParams(location.search).get('plan');
  if (requestedPlan === 'mini') plan.value = 'ミニ';
  if (requestedPlan === 'full') plan.value = '紹介営業フルサポート';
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

setupApplication();
