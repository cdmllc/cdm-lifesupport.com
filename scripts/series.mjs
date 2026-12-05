import {btn, link} from './ui.mjs';

const series = [
  {
    key: 'gate', name: 'GATE', verb: '出会う', shortType:'アポ獲得', type: 'アポ獲得代行',
    headline: '会いたい相手との、最初の約束を。',
    text: '相手探し、声かけ、日程調整をCDMが担当。お客様は、決まった日時に商談へ。',
    links: [['gate.html', 'アポ獲得代行を見る']]
  },
  {
    key: 'front', name: 'FRONT', verb: '選ばれる', shortType:'Web制作', type: 'ホームページ・LP制作',
    headline: '会う前に、仕事の価値が伝わる。',
    text: '会社の信頼を伝えるホームページと、一つの商品を届けるLP。目的に合わせて制作します。',
    links: [['website.html', 'ホームページ制作'], ['lp.html', 'LP制作']]
  },
  {
    key: 'base', name: 'BASE', verb: '育てる', shortType:'顧客管理', type: '紹介営業の顧客管理',
    headline: '紹介してくれた人に、その後を返す。',
    text: '誰からの紹介か、次に誰へ連絡するか。人脈と案件をつなぎ、次の紹介までフォローできます。',
    links: [['base/', '製品の実画面を見る']]
  }
];

const stagePanel = (item, index) => `
  <div class="series-panel" id="stage-${item.key}" data-series-panel${index ? ' hidden' : ''}>
    <div class="series-crop" data-media-frame data-motion-src="assets/series/${item.key}.mp4">
      <img class="series-art" src="assets/series/${item.key}.webp" width="1250" height="925" alt="" ${index ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">
    </div>
    <div class="series-mark"><span>CDM</span><strong>${item.name}</strong></div>
    <div class="series-caption"><p>${item.headline}</p><div>${item.links.map(([url, label]) => link(url, label)).join('')}</div></div>
  </div>`;

export const seriesHero = () => `
<section class="series-hero" aria-labelledby="series-heading" data-series>
  <div class="wrap">
    <div class="series-spread">
      <div class="series-intro">
        <h1 id="series-heading"><span>一度の出会いを、</span><span>次の紹介へ。</span></h1>
        <p>会いたい人と出会い、仕事の価値を伝え、<br class="series-desktop-break">そのご縁を育てる。合同会社CDMは、<br class="series-desktop-break">紹介で仕事が続く仕組みをつくります。</p>
        <div class="series-actions">${btn('#series-guide','サービスを選ぶ')}${link('meeting/','相談を予約する')}</div>
      </div>
      <div class="series-track" aria-label="サービスの切り替え">
        ${series.map((s,i) => `<a class="series-tab" href="#guide-${s.key}" id="select-${s.key}" data-series-select="${s.key}"><span class="series-count">0${i+1}</span><span><strong>${s.name}</strong><small><b>${s.verb}。</b><span>${s.type}</span><span class="short-type">${s.shortType}</span></small></span><span class="series-indicator" aria-hidden="true">↗</span></a>`).join('')}
      </div>
      <div class="series-stage">
        ${series.map(stagePanel).join('')}
        <button class="series-play" type="button" data-series-play hidden aria-label="動きと自動切り替えを停止"><span aria-hidden="true">Ⅱ</span></button>
      </div>
    </div>
  </div>
</section>`.replace(/\n[ \t]+/g, "\n");

export const seriesGuide = () => `
<section class="series-guide" id="series-guide" aria-labelledby="guide-heading"><div class="wrap">
  <div class="guide-heading"><h2 id="guide-heading">いま必要な支援を選ぶ。</h2>${link('products.html','商品・料金一覧')}</div>
  <div class="guide-grid">${series.map(s => `<article id="guide-${s.key}"><p class="guide-brand">CDM ${s.name}</p><h3>${s.type}</h3><p>${s.text}</p><div class="guide-links">${s.links.map(([url,label]) => link(url,label)).join('')}</div></article>`).join('')}</div>
  <div class="guide-more"><strong>現場の運営・引き継ぎを相談したい方</strong>${link('sales.html','営業代行')}${link('promotion.html','販促支援')}${link('manual.html','業務マニュアル作成')}</div>
</div></section>`.replace(/\n[ \t]+/g, "\n");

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
