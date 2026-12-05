import {fields, guides} from './fieldwork-data.mjs';
import {page} from './ui.mjs';

const guideUrl = guide => 'work-' + guide.key + '.html';
const fieldGuides = field => guides.filter(g => g.field === field.key);
const arrow = '<span aria-hidden="true">↗</span>';
const jump = (url, label) => `<a href="${url}">${label} ${arrow}</a>`;

function fieldCard(field, detailed) {
  return `<article class="field-card" id="field-${field.key}">
    <div class="field-art" data-media-frame><img src="assets/company/${field.art}-small.webp" alt="" width="800" height="460" loading="lazy" decoding="async"></div>
    <div class="field-card-body"><h3>${jump(field.url,field.key === 'promotion' ? '催事・量販店の販促支援' : field.name)}</h3>${detailed ? `<p>${field.intro}</p>` : ''}
    <ul>${fieldGuides(field).map(g=>`<li>${jump(guideUrl(g),g.name)}</li>`).join('')}</ul></div></article>`;
}

export function directory(home = false) {
  return `<section class="work-directory" aria-labelledby="work-heading"><div class="wrap">
    <div class="work-heading">${home ? '<div><p class="home-label">現場の仕事ガイド</p><h2 id="work-heading">どこまで、任せられるか。</h2></div>' : '<h2 id="work-heading">知りたい仕事から選ぶ</h2>'}
    ${home ? jump('fieldwork.html','12の仕事をすべて見る') : ''}</div>
    <div class="field-cards">${fields.map(f=>fieldCard(f,!home)).join('')}</div>
  </div></section>`;
}

function article(guide, field) {
  const other = guides.find(g => g.key === guide.related);
  return `<article class="work-article"><div class="wrap">
    <div class="work-overview"><div class="work-figure"><img src="assets/company/${field.art}-small.webp" width="800" height="460" alt=""></div>
    <div><p class="work-category">${field.name}　／　${guide.name}</p><h2>${guide.title}</h2><p>${guide.situation}</p></div></div>
    <div class="work-tool"><h2>${guide.tool}</h2><table><thead><tr>${guide.columns.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead>
    <tbody>${guide.rows.map(([key,value])=>`<tr><th scope="row">${key}</th><td>${value}</td></tr>`).join('')}</tbody></table>
    <p>${guide.next}</p></div>
    <nav class="work-links" aria-label="この仕事に関連するページ">${jump(field.url,field.name+'の事業内容')}${jump(guideUrl(other),other.name)}${guide.extra ? jump(...guide.extra) : ''}${jump('fieldwork.html#field-'+field.key,'同じ分野の仕事を探す')}</nav>
  </div></article>`;
}

export function fieldEntry(fieldKey) {
  const field = fields.find(f=>f.key===fieldKey);
  return `<section class="section"><div class="wrap"><h2>${field.name}の仕事を詳しく見る</h2><nav class="related" aria-label="${field.name}の仕事ガイド">${fieldGuides(field).map(g=>`<a class="text-link" href="${guideUrl(g)}">${g.name} ${arrow}</a>`).join('')}</nav></div></section>`;
}

export const fieldPages = {
  'fieldwork.html':page('現場の仕事ガイド','システム、営業代行、催事・量販店での販促支援。担当してほしい仕事を選ぶと、進め方や相談前に用意できる情報を具体例で確認できます。',directory(),'business',{workGuide:true}),
  ...Object.fromEntries(guides.map(g => [guideUrl(g),page(g.name,g.lead,article(g,fields.find(f=>f.key===g.field)),'business',{workGuide:true,guide:true,article:true})]))
};
