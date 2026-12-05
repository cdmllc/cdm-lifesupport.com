import {btn, link} from './ui.mjs';

const products = [
  {key:'gate', name:'GATE', type:'アポ獲得代行', short:'アポ獲得', headline:'会いたい相手との、最初の約束を。', links:[['gate.html','アポ獲得代行を見る']]},
  {key:'front', name:'FRONT', type:'ホームページ・LP制作', short:'Web制作', headline:'会う前に、仕事の価値が伝わる。', links:[['website.html','ホームページ制作'],['lp.html','LP制作']]},
  {key:'base', name:'BASE', type:'紹介営業の顧客管理', short:'顧客管理', headline:'紹介してくれた人に、その後を返す。', links:[['base/','製品の実画面を見る']]}
];

const business = [
  {key:'promotion', name:'催事・量販店', type:'店頭販促・現場運営', short:'販促支援', headline:'売り場に立ち、接客から商談まで。', links:[['promotion.html','販促支援の内容を見る']]},
  {key:'sales', name:'営業代行', type:'営業設計・商談・引き継ぎ', short:'新規開拓・商談', headline:'商材を理解し、最初の商談を一緒につくる。', links:[['sales.html','営業代行の内容を見る']]},
  {key:'operations', name:'業務システム', type:'顧客・案件・進捗の管理', short:'顧客・案件管理', headline:'案件の進み具合と、次の対応を見える形に。', links:[['business.html#systems-business','業務システムの事業内容を見る']]}
];

export function seriesHero(context) {
  const company = context === 'company';
  const items = company ? business : products;
  const heading = company ? '<span>営業と売り場を、</span><span>現場から動かす。</span>' : '<span>商品・料金</span>';
  const lead = company
    ? '営業代行では新規開拓から商談まで、催事・量販店では店頭での声かけから販売までを担います。商談後の顧客・案件を管理する業務システムも提供しています。'
    : 'アポ獲得、Web制作、紹介営業の顧客管理、業務マニュアル。目的に合う商品と、料金・依頼できる範囲をご確認いただけます。';
  const actions = company
    ? btn('business.html','事業内容を見る') + link('products.html','商品・料金を見る') + '<a class="text-link legacy-product" id="cdm-base" href="systems.html">CDM BASEの詳細を見る</a>'
    : btn('#series-guide','5商品の料金を比較') + link('meeting/','相談を予約する');
  const panels = items.map((item, i) => `
    <div class="series-panel" id="stage-${item.key}" data-series-panel${i ? ' hidden' : ''}>
      <div class="series-crop" data-media-frame data-motion-src="assets/${company?'company':'series'}/${item.key}.mp4">
        <img class="series-art" src="assets/${company?'company':'series'}/${item.key}.webp" width="${company?1080:1250}" height="${company?790:925}" alt="" ${i?'loading="lazy"':'fetchpriority="high"'} decoding="async">
      </div>
      ${company?'':`<div class="series-mark"><span>CDM</span><strong>${item.name}</strong></div>`}
      <div class="series-caption"><p>${item.headline}</p><div>${item.links.map(([url,label]) => link(url,label)).join('')}</div></div>
    </div>`).join('');
  return `
  <section class="series-hero ${company?'corporate-hero':'catalog-hero'}" aria-labelledby="series-heading" data-series>
    <div class="wrap"><div class="series-spread">
      <div class="series-intro">
        ${company?'<p class="home-label">合同会社CDM</p>':''}
        <h1 id="series-heading">${heading}</h1><p>${lead}</p>
        <div class="series-actions">${actions}</div>
      </div>
      <div class="series-track"${company?' id="service"':''} aria-label="${company?'事業':'商品'}の切り替え">
        ${items.map((s,i) => `<a class="series-tab" href="${company?s.links[0][0]:'#guide-'+s.key}" id="select-${s.key}" data-series-select="${s.key}"><span class="series-count">0${i+1}</span><span><strong>${s.name}</strong><small><span>${s.type}</span><span class="short-type">${s.short}</span></small></span><span class="series-indicator" aria-hidden="true">↗</span></a>`).join('')}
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
  return `<div class="page-hero service-cover"><div><p class="cover-brand">${name}${name.startsWith('CDM') ? `<small>${type}</small>` : ''}</p><h1>${coverHeadings[file] || title}</h1><p class="cover-lead">${page.lead}</p><div class="cover-links">${links.map(([url,label]) => link(url,label)).join('')}</div></div><figure class="cover-figure" data-media-frame><img src="${art}" width="${key === 'manual' ? 880 : 1250}" height="${key === 'manual' ? 780 : 925}" alt="" decoding="async"><figcaption>${type}</figcaption></figure></div>`;
}
