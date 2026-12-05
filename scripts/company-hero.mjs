import {news} from './ui.mjs';

const scenes = [
  {key:'operations', name:'システム', short:'顧客・案件管理', text:'誰からの紹介で、次に誰が動くのか。営業の現場から生まれたCDM BASEで、顧客と案件、その後の対応をつなぎます。', url:'business-systems.html', action:'システム事業を見る'},
  {key:'sales', name:'営業代行', short:'新規開拓・商談', text:'誰が、なぜその商材を選ぶのか。新規開拓から商談までCDMが担い、現場で得た伝え方を御社のチームに引き継ぎます。', url:'sales.html', action:'営業代行の仕事を見る'},
  {key:'promotion', name:'販促支援', short:'催事・量販店', text:'催事会場や量販店で、お客様への声かけから商談、スタッフの育成まで。売り場に立つ人と、当日の運営を支えます。', url:'promotion.html', action:'催事・量販店での仕事を見る'}
];
export function companyHero() {
  const panels = scenes.map((s,i) => `
    <div class="series-panel" id="stage-${s.key}" data-series-panel ${i?'hidden':''}>
      <div class="series-crop panorama" data-media-frame><picture>
        <source media="(max-width:650px)" srcset="assets/company/${s.key}-small.webp">
        <img src="assets/company/${s.key}-wide.webp" width="1600" height="920" alt="" decoding="async" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>
      </picture></div>
      <div class="scene-blade" aria-hidden="true"></div>
      <div class="scene-caption"><div class="wrap">
        <div class="scene-copy"><h2 class="scene-sector">${s.name}<span>${s.short}</span></h2>
        <p class="scene-lead">${s.text}</p>
        <a class="scene-action" href="${s.url}">${s.action}<span aria-hidden="true">→</span></a></div>
      </div></div>
    </div>`).join('');
  const tabs=scenes.map(s=>`<a class="series-tab" id="select-${s.key}" data-series-select="${s.key}" href="${s.url}"><span class="scene-thumb"><img src="assets/company/${s.key}-small.webp" width="100" height="64" alt=""></span><span><strong>${s.name}</strong><small>${s.short}</small></span></a>`).join('');
  return `<section class="series-hero corporate-hero" aria-labelledby="series-heading" data-series>
    <div class="company-show">
      <div class="mast-title"><div class="wrap"><p class="scene-label">合同会社CDM</p><h1 id="series-heading"><span>仕組みと現場で</span><span>営業を支援する</span></h1></div></div>
      <div id="service" class="series-track" aria-label="紹介する事業を選ぶ">${tabs}</div>
      <div class="series-stage">${panels}
        <button type="button" class="series-play" data-series-play hidden aria-label="動きと自動切り替えを停止"><span aria-hidden="true">Ⅱ</span></button>
      </div>
    </div>
    <div class="home-entrances"><div class="wrap"><a href="business.html">事業一覧<span aria-hidden="true">↗</span></a><a href="fieldwork.html">現場の仕事ガイド<span aria-hidden="true">↗</span></a><a href="products.html">商品・料金<span aria-hidden="true">↗</span></a></div></div>
  </section>`;
}
export function homeNews(){
  const n=news[0];
  return `<aside class="home-news" aria-label="お知らせ"><div class="wrap"><strong>お知らせ</strong><time datetime="${n.date.replaceAll('.','-')}">${n.date}</time><a href="${n.url}">${n.title}</a><a class="news-index" href="news.html">一覧へ <span aria-hidden="true">↗</span></a></div></aside>`;
}
