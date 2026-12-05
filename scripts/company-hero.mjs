import {news} from './ui.mjs';

const scenes = [
  {
    key:'operations', art:'crm', device:true, name:'システム', short:'顧客・案件管理',
    alt:'CDM BASEの案件管理画面。公開デモの架空の案件を、担当者や進捗とともに一覧表示しています。',
    text:'誰からの紹介で、次に誰が動くのか。CDM BASEは、顧客と商談の状況をひとつの画面にまとめます。',
    url:'business-systems.html', action:'システム事業を見る'
  },
  {
    key:'sales', art:'meeting', name:'営業代行', short:'新規開拓・商談',
    alt:'テーブルに商談資料を広げ、向かい合って握手を交わす二人。',
    text:'誰が、なぜその商品を選ぶのか。新規開拓から商談までCDMが担い、現場で得た伝え方を御社のチームに引き継ぎます。',
    url:'sales.html', action:'営業代行の仕事を見る'
  },
  {
    key:'promotion', art:'retail', name:'販促支援', short:'催事・量販店',
    alt:'商業施設の催事ブースで、スタッフが来場者を迎え、商品を案内する様子を描いたイラスト。',
    text:'催事会場や量販店で、お客様への声かけから商談、スタッフの育成まで。売り場に立つ人と、当日の運営を支えます。',
    url:'promotion.html', action:'催事・量販店での仕事を見る'
  },
  {
    key:'gate', art:'appointment', name:'アポ獲得', short:'CDM GATE',
    alt:'アポイントの日程を管理する卓上カレンダーと、連絡に使うヘッドセット。',
    text:'会いたい相手の条件をお聞かせください。CDM GATEが、相手探し、声かけ、商談の日程調整までを代行します。',
    url:'gate.html', action:'アポ獲得の内容・料金を見る'
  },
  {
    key:'lp', art:'landing', device:true, name:'LP制作', short:'CDM FRONT',
    alt:'CDM BASEの販売ページを、パソコンとスマートフォンで開いた制作例。',
    text:'商品を知り、納得して、申し込むまでを1ページに。CDM FRONTが、パソコンでもスマートフォンでも読みやすいLPを制作します。',
    url:'lp.html', action:'LP制作の内容・料金を見る'
  }
];
function sceneImage(scene, size) {
  return `assets/company/hero-${scene.art}-${size}.webp${scene.device ? '?v=2' : ''}`;
}
export function companyHero() {
  const panels = scenes.map((s,i) => `
    <div class="series-panel" id="stage-${s.key}" data-series-panel ${i?'hidden':''}>
      <div class="series-crop panorama${s.device ? ' device-scene' : ''}" data-media-frame><picture>
        <source media="(max-width:650px)" srcset="${sceneImage(s,'small')}">
        <img src="${sceneImage(s,'wide')}" width="1500" height="860" alt="${s.alt}" decoding="async" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>
      </picture></div>
      <div class="scene-blade" aria-hidden="true"></div>
      <div class="scene-caption"><div class="wrap">
        <div class="scene-copy"><h2 class="scene-sector">${s.name}<span>${s.short}</span></h2>
        <p class="scene-lead">${s.text}</p>
        <a class="scene-action" href="${s.url}">${s.action}<span aria-hidden="true">→</span></a></div>
      </div></div>
    </div>`).join('');
  const tabs=scenes.map(s=>`<a class="series-tab" id="select-${s.key}" data-series-select="${s.key}" href="${s.url}"><span class="scene-thumb${s.device ? ' device-thumb' : ''}"><img src="${sceneImage(s,'small')}" width="100" height="64" alt=""></span><span><strong>${s.name}</strong><small>${s.short}</small></span></a>`).join('');
  return `<section class="series-hero corporate-hero" aria-labelledby="series-heading" data-series>
    <div class="company-show">
      <div class="mast-title"><div class="wrap"><p class="scene-label">合同会社CDM</p><h1 id="series-heading"><span>仕組みと現場で</span><span>営業を支援する</span></h1></div></div>
      <div id="service" class="series-track" aria-label="事業とサービスを選ぶ">${tabs}</div>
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
