export const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// お問い合わせの受付先（Google Apps Script のウェブアプリURL）。空のあいだは、これまでのメールアプリ方式で動く。
// 受付スクリプトの控え：01_AI用/作業データ/20261206-会社HP問い合わせ受付/Code.gs
export const contactEndpoint = 'https://script.google.com/macros/s/AKfycbwgPwq6pIUWMCYAHXiydp7NI4uUuoUGiTtkfIPYW3J4WhLEhCV0j1Q7PaE3AgYuXpG7/exec';
export const directContact = Boolean(contactEndpoint);
export const arrow = '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg>';
export const link = (href, text, style = 'text-link') => `<a class="${style}" href="${href}">${text}${arrow}</a>`;
export const btn = (href, text, secondary = false) => link(href, text, `btn${secondary ? ' secondary' : ''}`);
export const paras = items => items.map(s => `<p>${s}</p>`).join('\n');
export const list = items => `<ul class="content-list">${items.map(s => `<li>${s}</li>`).join('')}</ul>`;
export const section = (title, body, {id = '', tone = '', intro = ''} = {}) => `<section${id ? ` id="${id}"` : ''} class="section ${tone}"><div class="wrap"><h2>${title}</h2>${intro ? `<p class="section-intro">${intro}</p>` : ''}${body}</div></section>`;
export const split = (title, body, side) => `<div class="split"><div><h3>${title}</h3>${body}</div><div>${side}</div></div>`;
export const rows = items => `<div class="numbered-rows">${items.map(([title, text], i) => `<article class="numbered-row"><span class="row-number">${String(i + 1).padStart(2, '0')}</span><h3>${title}</h3><p>${text}</p></article>`).join('')}</div>`;
export const columns = items => `<div class="columns">${items.map(([title, text]) => `<article><h3>${title}</h3><p>${text}</p></article>`).join('')}</div>`;
export const related = items => `<nav class="related" aria-label="関連ページ">${items.map(([url, title]) => link(url, title)).join('')}</nav>`;
export const page = (title, lead, body, group = 'about', extra = {}) => ({title, lead, body, group, ...extra});

export const services = [
  {url:'business-systems.html', number:'01', label:'BUSINESS SYSTEMS', title:'システム', text:'顧客と案件を管理するCDM BASE、LP・ホームページを制作するCDM FRONT、商談のアポを獲得するCDM GATEを提供しています。', tags:['顧客・案件管理','Web制作','アポ獲得']},
  {url:'sales.html', number:'02', label:'SALES OUTSOURCING', title:'営業代行', text:'新規顧客開拓からアポイント獲得、商談、クロージングまで。企業の営業活動を実行と改善の両面から支援します。', tags:['新規開拓','アポイント獲得','商談・クロージング']},
  {url:'promotion.html', number:'03', label:'SALES PROMOTION', title:'販促支援', text:'量販店や催事会場で、商品・サービスの魅力を届けます。接客、商談、スタッフ育成、現場運営まで支援します。', tags:['量販店','催事会場','販売・現場運営']}
];
export const serviceCards = (items = services) => `<div class="service-grid">${items.map(s => `<article class="service-card"><div class="service-meta"><span class="service-number">${s.number}</span><span class="service-label">${s.label}</span></div><h3>${s.title}</h3><p>${s.text}</p><ul class="tags">${s.tags.map(t => `<li>${t}</li>`).join('')}</ul>${link(s.url, '詳しく見る')}${s.url === 'business-systems.html' ? '<button class="text-link demo-open" type="button" data-open-demo>CRMの画面イメージを見る'+arrow+'</button>' : ''}</article>`).join('')}</div>`;
export const strengths = [
  ['自社で使っている','顧客管理のCDM&nbsp;BASEは、自分たちの紹介営業で必要になって開発し、自社で運用しています。使いにくいところは、まず自分たちが困ります。'],
  ['件数を約束する','アポ獲得代行のCDM&nbsp;GATEは、標準条件で月5アポを保証しています。届かない月は、追加料金なしで届くまで続けます。月払いの場合、翌月の月額は通常どおりいただき、足りなかった件数を翌月の5件に足します。足りない件数が残ったまま解約された場合は、届くまで月額なしで続けます。'],
  ['売り場にも立つ','オンラインの新規開拓だけでなく、量販店や催事会場での声かけ・商談・クロージングまで担当します。通信関連を含む販売現場の経験があります。'],
  ['やり方を手元に残す','営業代行では、反応のよかった伝え方や、よく出る質問への答えを整理して引き継ぎます。Web制作では、サイト一式・使用素材・更新手順をお渡しします。']
];
export const values = [
  ['現場から考える','実際の顧客、営業担当者、販売現場から得られる情報を大切にする。'],
  ['まず動く','完璧な計画を待つより、小さく実行し、結果から改善する。'],
  ['数字で向き合う','感覚ではなく、行動と成果を数字で確認する。'],
  ['誠実に積み上げる','短期的な利益より、長期的な信頼を重視する。'],
  ['仕組みにする','個人の能力だけに依存せず、再現できる方法へ変える。']
];
export const cases = [
  {url:'case-crm.html', label:'システム販売', title:'賃貸仲介で、内見後に紹介者へ報告する', text:'一件のご紹介から、担当者への引き継ぎと内見後の報告までをご紹介します。'},
  {url:'case-sales.html', label:'営業代行', title:'新規顧客獲得に向けた営業活動を整える', text:'ターゲット整理、アプローチ、商談化、進捗共有。新規開拓に必要な実行と改善の流れをご紹介します。'},
  {url:'case-promotion.html', label:'販促支援', title:'量販店・催事会場での販売活動を支える', text:'接客から商談、クロージング、現場の振り返りまで。販売現場を動かす支援内容をご紹介します。'}
];
export const caseCards = () => `<div class="case-grid">${cases.map((c, i) => `<article class="case-card"><span class="small-label">${c.label}</span><span class="case-index">${String(i+1).padStart(2,'0')}</span><h3>${c.title}</h3><p>${c.text}</p>${link(c.url, '支援内容を見る')}</article>`).join('')}</div>`;
export const news = [
  {url:'gate/', date:'2026.12.05', category:'SERVICE', title:'アポ獲得代行「CDM&nbsp;GATE」のご案内を公開しました'},
  {url:'news-base.html', date:'2026.11.11', category:'SERVICE', title:'顧客管理「CDM&nbsp;BASE」と、オンライン相談の日程調整ページを公開しました'},
  {url:'news-renewal.html', date:'2026.09.28', category:'CORPORATE', title:'コーポレートサイトをリニューアルしました'},
  {url:'news-services.html', date:'2026.09.28', category:'SERVICE', title:'システム販売・営業代行・販促支援の詳細ページを公開しました'},
  {url:'news-recruit.html', date:'2026.09.28', category:'RECRUIT', title:'採用情報・募集要項を更新しました'}
];
export const newsRows = () => `<div class="news-list">${news.map(n => `<article class="news-row" data-category="${n.category}"><time datetime="${n.date.replaceAll('.','-')}">${n.date}</time><span class="news-category">${n.category}</span>${link(n.url, n.title, 'news-link')}</article>`).join('')}</div>`;
export const faqGroups = [
  {id:'faq-sales', title:'営業代行・催事', items:[
    ['CDM GATEとCDM BASEの違いは何ですか？','CDM GATEは、商談相手を探して日程を調整するアポ獲得代行です。CDM BASEは、紹介者や商談の経緯、次の連絡日を自分で管理できる顧客管理システム（CRM）です。どちらも合同会社CDMが提供しています。'],
    ['営業代行はどの工程から依頼できますか？','新規開拓、アポイント獲得、商談、クロージングなどから、必要な工程をご相談いただけます。商材や対象顧客、現在の体制を伺い、支援範囲をご提案します。'],
    ['営業戦略が決まっていなくても相談できますか？','ご相談いただけます。対象顧客、商品の特徴、現在の課題を整理し、実行する業務と確認する指標を一緒に考えます。'],
    ['販促支援はどのような場所に対応しますか？','量販店、商業施設、催事会場などの販売現場を想定しています。会場の所在地、開催日、商材、必要人数を添えてご相談ください。対応可否は案件ごとに確認します。'],
    ['通信以外の商材も相談できますか？','はい。通信関連の販売現場での経験を活かしながら、商材や販売条件に合わせた支援を検討します。専門知識や資格が必要な場合は、要件を確認して対応可否をご案内します。'],
    ['販促スタッフの育成や現場運営も依頼できますか？','接客・提案の進め方、スタッフへの共有、進捗の確認などもご相談いただけます。役割分担と管理範囲は開始前にすり合わせます。'],
    ['CDM GATEでどこまで任せられますか？','会いたい相手の条件を伺い、相手探し・声かけ・日程調整を担当します。標準条件は月5件のアポイントを保証し、届かなかった場合は5件に達するまで追加料金なしで続けます。月払いの場合、翌月の月額は通常どおりいただき、足りなかった件数を翌月の5件に足します。足りない件数が残ったまま解約された場合は、届くまで月額なしで続けます。業種や役職、地域を細かく絞る場合は保証件数を個別にお見積もりします。']
  ]},
  {id:'faq-systems', title:'システム開発・Web制作', items:[
    ['CDM BASEでは何を管理できますか？','お客さんの情報と紹介のつながり、商談・アポ、案件の進み具合、入金予定、タスクをひとつの画面で管理できます。紹介率の自動計算、入金遅れや期限のお知らせ、商談のAI要約、名刺の読み取りにも対応しています。'],
    ['CDM BASEの画面を見られますか？','商品ページでは、架空データで紹介のつながりや案件管理を試せます。オンラインの画面見学では、普段受けている紹介を一例に、登録から商談後の対応までをご案内します。'],
    ['現在使っている管理方法に合わせて導入できますか？','現在の表計算シート、案件の流れ、管理項目を伺い、導入方法を検討します。データ移行、外部連携、追加開発の可否と費用は個別に確認します。'],
    ['ホームページとLPは、どちらを相談すればよいですか？','会社の事業や窓口を案内するならホームページ、一つの商品を紹介して問い合わせにつなげるならLPが向いています。CDM FRONTで両方の制作範囲を比較できます。']
  ]},
  {id:'faq-terms', title:'費用・契約・対応エリア', items:[
    ['費用や契約期間を教えてください。','システム・制作・営業代行とも、ご希望に合う範囲と条件を伺ってからご案内します。CDM BASEはプランと利用人数に応じ、初回のお支払い、最低契約期間の合計、更新・解約の条件をお申し込み前にご確認いただけます。'],
    ['成果報酬で依頼できますか？','案件によって検討できます。成果の定義、対象業務、報告方法、報酬発生条件を確認します。すべての案件が完全成果報酬になるわけではありません。'],
    ['対応エリアはどこですか？','CDM BASEやご相談はオンラインで全国に対応しています。現地での販促支援は場所や日程、営業代行は実施方法によって対応可否が変わりますので、個別にご相談ください。']
  ]},
  {id:'faq-people', title:'採用・パートナー・お問い合わせ', items:[
    ['未経験でも採用に応募できますか？','営業の基礎を学びたい方も歓迎しています。商材理解、顧客対応、提案などを実務で身につけ、習熟度に合わせて役割を広げます。'],
    ['業務委託はリモートで働けますか？','完全成果報酬の営業案件ではフルリモートが可能です。日給制の販促案件などは量販店・催事会場での稼働が中心で、すべての案件がリモート対応ではありません。'],
    ['パートナーとして連携できますか？','個人・法人の方を対象に、光回線・電気・ガスなどの取次パートナーを募集しています。お客様のご紹介のみ、お申し込みまでのご案内のどちらもご相談いただけます。'],
    ['問い合わせフォームから直接送信されますか？',directContact ? 'はい。入力内容を確認画面で確かめて「この内容で送信する」を押すと、合同会社CDMに届きます。うまく送れない場合は、メールアプリや公式LINEからもお送りいただけます。オンラインでの相談をご希望の場合は、無料相談の予約ページから日時を選べます。' : '入力内容を確認後、「メールアプリを開く」を押すと、ceo@cdm-lifesupport.com 宛てのメールを作成します。最後にメールアプリで送信してください。公式LINEからのご相談も可能です。オンラインでの相談をご希望の場合は、日程調整ページから日時を選んでご予約いただけます。']
  ]}
];
export const faq = faqGroups.flatMap(group => group.items);
export const faqItems = (items = faq) => `<div class="faq-list">${items.map(([q,a]) => `<details><summary>${q}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></summary><p>${a}</p></details>`).join('')}</div>`;
export const numbers = () => `<div class="numbers"><div><strong><b data-count="2025">2025</b><span>年</span></strong><p>2月設立</p></div><div><strong><b data-count="3">3</b><span>領域</span></strong><p>システム販売・営業代行・販促支援</p></div><div><strong><b data-count="5">5</b><span>商品</span></strong><p>CRM・ホームページ・LP・アポ獲得代行・業務マニュアル</p></div></div>`;
// Pentagon of the five strengths. All axes are equal: it shows the set, not a score.
export const radar = () => {
  const point = (i, r) => {const a = (-90 + i * 72) * Math.PI / 180; return [200 + r * Math.cos(a), 200 + r * Math.sin(a)].map(n => n.toFixed(1)).join(',');};
  const ring = r => strengths.map((_, i) => point(i, r)).join(' ');
  return `<svg viewBox="-30 -10 460 420" aria-hidden="true">${[.34,.67,1].map(f => `<polygon class="web" points="${ring(130 * f)}"/>`).join('')}${strengths.map((_, i) => `<line class="spoke" x1="200" y1="200" x2="${point(i,130).split(',')[0]}" y2="${point(i,130).split(',')[1]}"/>`).join('')}<polygon class="shape" points="${ring(112)}"/>${strengths.map(([name], i) => {const [x,y] = point(i,112).split(','); const [lx,ly] = point(i,166).split(','); return `<circle class="vertex" cx="${x}" cy="${y}" r="6" style="--d:${i*.12}s"/><text class="label" x="${lx}" y="${Number(ly)+5}" style="--d:${i*.12}s">${name}</text><text class="label radar-num" x="${lx}" y="${Number(ly)-16}" style="--d:${i*.12}s">0${i+1}</text>`;}).join('')}</svg>`;
};
export const messageExcerpt = `<div class="message-grid"><figure><img src="assets/ceo-iwao.jpg" width="800" height="1200" loading="lazy" alt="合同会社CDM 代表社員 岩男大輝"><figcaption>合同会社CDM 代表社員<br><strong>岩男 大輝</strong></figcaption></figure><div><h3>小さな積み重ねが、<br>大きな成果をつくる。</h3>${paras(['一件電話すること。一人のお客様と向き合うこと。昨日より一つ改善すること。営業の成果は、こうした丁寧な積み重ねから生まれます。','私たちはまだ若い会社です。だからこそ、速く動き、一つひとつの仕事に責任を持つ。いただいた仕事に、誠実に結果で応える会社であり続けます。'])}${link('message.html','代表メッセージを読む')}</div></div>`;
export const flow = [
  ['お問い合わせ','相談したい業務や課題を、フォーム・メール・公式LINEでお知らせください。'],
  ['ヒアリング','商材、対象顧客、現在の体制、希望する時期、目標を確認します。'],
  ['ご提案・お見積もり','実施範囲、進め方、体制、費用、確認する指標をご提案します。'],
  ['条件確認・ご契約','業務範囲、報酬条件、情報の取り扱い、報告方法などをすり合わせます。'],
  ['支援開始','必要な準備を整え、合意した業務を開始します。実施状況を共有します。'],
  ['振り返り・改善','活動と結果を確認し、課題を整理。次の行動や運用を改善します。']
];
// 代表と会社の基本情報。初めて来た人が「誰がやっているか」をその場で確かめられるようにする（2026-12-05 レビュー反映）
export const ownerNote = (text = 'ご相談は担当者が伺います。現在のやり方と困っていることを聞いたうえで、合うサービスだけをご案内します。') => `<section class="owner-note" aria-labelledby="owner-note-title"><div class="wrap"><div class="owner-note-grid"><figure class="owner-note-photo"><img src="assets/ceo-iwao.jpg" width="800" height="1200" loading="lazy" decoding="async" alt="合同会社CDMの代表社員、岩男大輝"></figure><div class="owner-note-copy"><p class="owner-note-label">運営会社の代表</p><h2 id="owner-note-title">合同会社CDM　代表社員 <strong>岩男 大輝</strong></h2><p>${text}</p><dl class="owner-note-facts"><div><dt>設立</dt><dd>2025年2月</dd></div><div><dt>法人番号</dt><dd>2021003015576</dd></div><div><dt>インボイス</dt><dd>登録済み（T2021003015576）</dd></div></dl><div class="owner-note-links"><a class="text-link" href="message.html">代表メッセージ${arrow}</a><a class="text-link" href="company.html">会社概要${arrow}</a></div></div></div></div></section>`;
