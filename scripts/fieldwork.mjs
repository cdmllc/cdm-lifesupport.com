import {fields, guides} from './fieldwork-data.mjs';
import {photo} from './service-covers.mjs';
import {introduction} from './identity.mjs';
import {page} from './ui.mjs';

const guideUrl = guide => 'work-' + guide.key + '.html';
const fieldGuides = field => guides.filter(g => g.field === field.key);
const arrow = '<span aria-hidden="true">↗</span>';
const jump = (url, label) => `<a href="${url}">${label} ${arrow}</a>`;

function fieldCard(field) {
  const guideLinks = '<ul>'+fieldGuides(field).map(g=>`<li>${jump(guideUrl(g),g.name)}</li>`).join('')+'</ul>';
  return `<article class="field-card" id="field-${field.key}">
    <div class="field-art field-art-${field.key}" data-media-frame>${field.key==='operations' ? '<img src="assets/company/hero-crm-small.webp?v=2" alt="" width="900" height="540" loading="lazy" decoding="async">' : photo(field.key==='sales'?'sales':'retail','',true)}${field.key === 'operations' ? '' : '<span class="field-photo-note">'+(field.key === 'sales' ? '商談' : '接客')+'イメージ</span>'}</div>
    <div class="field-card-body"><h3>${field.key === 'promotion' ? '営業代行のうち、催事・店頭販売' : field.name}</h3><p>${field.intro}</p><a class="field-main-link" href="${field.url}">事業内容と依頼できること ${arrow}</a>
    ${guideLinks}</div></article>`;
}

function homePillars() {
  const panel = (key, title, intro, links, matches) => {
    const items = guides.filter(matches).map(g => '<li>'+jump(guideUrl(g),g.name)+'</li>').join('');
    const image = key === 'operations' ? 'company/hero-crm-wide.webp' : 'editorial/sales-1400.webp';
    const cover = '<header class="pillar-plate"><img src="assets/'+image+'" width="1400" height="788" loading="lazy" decoding="async" alt=""><h3>'+title+'</h3></header>';
    return '<article class="pillar-panel" id="select-'+key+'">'+cover+'<div class="pillar-body"><p>'+intro+'</p><div class="pillar-links">'+links.map(([url,label])=>(url==='promotion.html'?jump(url,label).replace('<a ','<a id="select-promotion" '):jump(url,label))).join('')+'</div></div></article>';
  };
  return '<section class="home-pillars" id="service" aria-labelledby="work-heading"><div class="wrap"><h2 id="work-heading">CDMとは</h2><p class="company-intro">'+introduction+'商談相手を探す営業代行と、紹介後の連絡や案件を管理するシステム開発を手がけています。<a href="about.html">CDMのサービスの選び方を読む '+arrow+'</a></p><div class="pillar-pair">'+
    panel('operations','システム開発','紹介のつながり、案件の進捗、次に連絡する日。営業の現場で必要な情報をまとめる仕組みと、商談前に会社や商品を知ってもらうWebサイトをつくります。',[['business-systems.html','開発でできること'],['base/','CDM BASEを見る'],['front/','CDM FRONTを見る']],g=>g.field==='operations')+
    panel('sales','営業代行','会いたい相手を探し、声をかけ、商談の席へ。オンラインの新規開拓から、催事・量販店での接客や販売まで担います。',[['sales.html','営業代行で頼めること'],['gate/','CDM GATEを見る'],['promotion.html','催事・量販店の販促支援']],g=>g.field!=='operations')+
    '</div></div></section>';
}
export function directory(home = false) {
  if (home) return homePillars();
  return `<section class="work-directory" aria-labelledby="work-heading"><div class="wrap">
    <div class="work-heading"><h2 id="work-heading">知りたい仕事から選ぶ</h2>
    </div>
    <div class="field-cards">${fields.map(field=>fieldCard(field)).join('')}</div>
  </div></section>`;
}

function article(guide, field) {
  const other = guides.find(g => g.key === guide.related);
  const service = guide.key === 'work-manual' ? '業務マニュアル作成' : field.enquiryService;
  const query = new URLSearchParams({type:'事業のご相談', message:guide.name+'について相談したいです。'});
  if (service) query.set('service',service);
  const enquiry = 'contact.html?' + query.toString().replaceAll('&','&amp;') + '#contact-form';
  return `<article class="work-article"><div class="wrap">
    <div class="work-overview work-context">
    <div><p>${guide.situation}</p></div></div>
    <div class="work-tool" id="work-tool"><h2>${guide.tool}</h2><table><thead><tr>${guide.columns.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead>
    <tbody>${guide.rows.map(([key,value])=>`<tr><th scope="row">${key}</th><td>${value}</td></tr>`).join('')}</tbody></table>
    <p>${guide.next}</p><a class="text-link" href="${enquiry}">${guide.name}について相談する ${arrow}</a></div>
    <nav class="work-links" aria-label="この仕事に関連するページ">${jump(field.url,field.name+'の事業内容')}${jump(guideUrl(other),other.name)}${guide.extra ? jump(...guide.extra) : ''}${jump('fieldwork.html#field-'+field.key,'同じ分野の仕事を探す')}</nav>
  </div></article>`;
}

export function fieldEntry(fieldKey) {
  const field = fields.find(f=>f.key===fieldKey);
  return `<section class="section"><div class="wrap"><h2>${field.name}の仕事を詳しく見る</h2><p class="section-intro">実際に起きる場面を例に、進め方と、相談前に用意できる情報をまとめています。</p><nav class="related" aria-label="${field.name}の仕事ガイド">${fieldGuides(field).map(g=>`<a class="text-link" href="${guideUrl(g)}">${g.name} ${arrow}</a>`).join('')}</nav></div></section>`;
}

export const fieldPages = {
  'fieldwork.html':page('現場の仕事ガイド','システム開発と営業代行の現場で、実際にどんな仕事を頼めるか。案件の管理、商談、催事・量販店での接客など、気になる業務の進め方を具体例で確認できます。',directory(),'business',{workGuide:true}),
  ...Object.fromEntries(guides.map(g => [guideUrl(g),page(g.name,g.lead,article(g,fields.find(f=>f.key===g.field)),'business',{workGuide:true,guide:true,article:true,guideData:{guide:g,field:fields.find(f=>f.key===g.field)}})]))
};
