import {btn, link} from './ui.mjs';

const products = [
  {key:'gate', name:'GATE', type:'アポ獲得代行', short:'アポ獲得', headline:'会いたい相手との、最初の約束を。', links:[['gate.html','アポ獲得代行を見る']]},
  {key:'front', name:'FRONT', type:'ホームページ・LP制作', short:'Web制作', headline:'会う前に、仕事の価値が伝わる。', links:[['website.html','ホームページ制作'],['lp.html','LP制作']]},
  {key:'base', name:'BASE', type:'紹介営業の顧客管理', short:'顧客管理', headline:'紹介してくれた人に、その後を返す。', links:[['base/','製品の実画面を見る']]}
];

export function catalogHero() {
  const items = products;
  const heading = '<span>商品・料金</span>';
  const lead = 'アポ獲得、Web制作、紹介営業の顧客管理、業務マニュアル。目的に合う商品と、料金・依頼できる範囲をご確認いただけます。';
  const actions = btn('#series-guide','5商品の料金を比較') + link('meeting/','相談を予約する');
  const panels = items.map((item, i) => `
    <div class="series-panel" id="stage-${item.key}" data-series-panel${i ? ' hidden' : ''}>
      <div class="series-crop" data-media-frame data-motion-src="assets/series/${item.key}.mp4">
        <img class="series-art" src="assets/series/${item.key}.webp" width="1250" height="925" alt="" ${i?'loading="lazy"':'fetchpriority="high"'} decoding="async">
      </div>
      <div class="series-mark"><span>CDM</span><strong>${item.name}</strong></div>
      <div class="series-caption"><p>${item.headline}</p><div>${item.links.map(([url,label]) => link(url,label)).join('')}</div></div>
    </div>`).join('');
  return `
  <section class="series-hero catalog-hero" aria-labelledby="series-heading" data-series>
    <div class="wrap"><div class="series-spread">
      <div class="series-intro">

        <h1 id="series-heading">${heading}</h1><p>${lead}</p>
        <div class="series-actions">${actions}</div>
      </div>
      <div class="series-track" aria-label="商品の切り替え">
        ${items.map((s,i) => `<a class="series-tab" href="#guide-${s.key}" id="select-${s.key}" data-series-select="${s.key}"><span class="series-count">0${i+1}</span><span><strong>${s.name}</strong><small><span>${s.type}</span><span class="short-type">${s.short}</span></small></span><span class="series-indicator" aria-hidden="true">↗</span></a>`).join('')}
      </div>
      <div class="series-stage">${panels}
        <button class="series-play" type="button" data-series-play hidden aria-label="動きと自動切り替えを停止"><span aria-hidden="true">Ⅱ</span></button>
      </div>
    </div></div>
  </section>`.replace(/\n[ \t]+/g, '\n');
}

const detailArt = {
  'gate.html': ['gate', 'CDM GATE', 'アポ獲得代行', [['#roles','お客様とCDMの役割'],['#faq','よくある質問']]],
  'website.html': ['front', 'CDM FRONT', 'ホームページ制作', [['#scope','制作範囲と料金'],['lp.html','LP制作と比較']]],
  'lp.html': ['front', 'CDM FRONT', 'LP制作', [['#scope','制作範囲と料金'],['website.html','ホームページ制作と比較']]],
  'systems.html': ['base', 'CDM BASE', '紹介営業の顧客管理', [['base/','製品の実画面を見る'],['#base-price','料金を確認']]],
  'manual.html': ['manual', '業務マニュアル作成', '手順書・チェックリスト', [['#manual-delivery','納品物を確認'],['#manual-price','分析と制作の料金']]]
};

const coverHeadings = {
  'website.html': '会社の仕事が伝わる、<br>ホームページを。',
  'lp.html': '一つの商材の魅力を、<br>一枚のページに。',
  'systems.html': '紹介が続く、<br>顧客管理を。',
  'manual.html': '現場の手順を、<br>引き継げる形に。'
};

export function productHero(file, page, title) {
  const item = detailArt[file];
  if (!item) return `<div class="page-hero"><h1>${title}</h1><p>${page.lead}</p></div>`;
  const [key, name, type, links] = item;
  const art = key === 'manual' ? 'assets/products/manual.jpg' : `assets/series/${key}.webp`;
  const image = file === 'lp.html'
    ? '<picture class="lp-example"><source media="(max-width:650px)" srcset="assets/company/hero-landing-small.webp?v=2"><img src="assets/company/hero-landing-wide.webp?v=2" width="1500" height="860" alt="制作例。CDM BASEの紹介ページをパソコンとスマートフォンで開いた画面。" decoding="async"></picture>'
    : `<img src="${art}" width="${key === 'manual' ? 880 : 1250}" height="${key === 'manual' ? 780 : 925}" alt="" decoding="async">`;
  return `<div class="page-hero service-cover"><div><p class="cover-brand">${name}${name.startsWith('CDM') ? `<small>${type}</small>` : ''}</p><h1>${coverHeadings[file] || title}</h1><p class="cover-lead">${page.lead}</p><div class="cover-links">${links.map(([url,label]) => link(url,label)).join('')}</div></div><figure class="cover-figure" data-media-frame>${image}<figcaption>${type}</figcaption></figure></div>`;
}
