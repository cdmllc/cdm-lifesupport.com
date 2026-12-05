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
