import {link} from './ui.mjs';
import {salesCycle} from './sales-cycle.mjs';

const covers = {
  'sales.html': {
    mood:'sales', label:'営業代行', lines:['新規開拓から、','商談の席まで。'],
    lead:'誰にどう提案するかを一緒に決め、CDMが相手探しから商談までを担当します。現場で得た伝え方は、御社のチームへ引き継ぎます。',
    action:['#capabilities','依頼できる業務を見る']
  },
  'promotion.html': {
    mood:'retail', label:'催事・量販店の販促支援', lines:['売り場に立ち、','商品の魅力を届ける。'],
    lead:'催事や量販店で、声かけ、商品説明、商談を担います。開催前の準備から当日のスタッフ配置、その後の振り返りまでご相談いただけます。',
    action:['#retail-scope','売り場で任せられること']
  },
  'systems.html': {
    mood:'base', label:'CDM BASE ／ 紹介営業の顧客管理', lines:['誰の紹介か。','次に誰が動くか。'],
    lead:'紹介元、案件の進捗、次に連絡する日を一つに。商談が終わった後も、紹介してくれた方へ経過を返せるようにする顧客管理システムです。',
    action:['#base-functions','機能を確認する'], more:['base/','登録なしで試す']
  },
  'gate.html': {
    mood:'gate', label:'CDM GATE ／ アポ獲得代行', lines:['会いたい相手と、','商談の約束を。'],
    lead:'会いたい相手と空いている日時を伺い、候補探し、声かけ、日程調整までを代行します。標準条件で月5アポを保証。届かない月は、届くまで続けます。',
    action:['#apply','無料で相談する'], more:['#roles','任せられる範囲を見る']
  },
  'website.html': {
    mood:'website', label:'CDM FRONT ／ ホームページ制作', lines:['会社の仕事が','伝わるサイトを。'],
    lead:'初めて訪れた人が、どんな会社で、何を相談できるか分かるように。会社紹介・事業内容・問い合わせ先を整理し、スマホでも使いやすいサイトを制作します。',
    action:['#scope','制作範囲を見る'], more:['lp.html','LP制作と比較']
  },
  'lp.html': {
    mood:'lp', label:'CDM FRONT ／ LP制作', lines:['一つの商品の魅力を、','一枚のページに。'],
    lead:'商品の特長、料金、申し込み方法を、読み手が知りたい順番に並べます。広告のリンク先や、商談の後に送れる商品紹介ページを制作します。',
    action:['#scope','制作範囲を見る'], more:['#lp-example','制作例を見る']
  },
  'manual.html': {
    mood:'manual', label:'業務マニュアル作成', lines:['現場の手順を、','次の担当者へ。'],
    lead:'担当者への聞き取りと既存資料から、仕事の流れを整理。初めて担当する人が見ながら動ける手順書やチェックリストにまとめます。',
    action:['#manual-delivery','納品物を確認する'], more:['#manual-price','進め方と範囲を見る']
  }
};

export function photo(kind, alt = '', lazy = false) {
  return `<img src="assets/editorial/${kind}-1400.webp" srcset="assets/editorial/${kind}-720.webp 720w, assets/editorial/${kind}-1400.webp 1400w" sizes="(max-width:720px) 100vw, 55vw" width="1400" height="933" alt="${alt}" decoding="async" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'}>`;
}

const image = (src, alt, w, h) => `<img src="${src}" width="${w}" height="${h}" alt="${alt}" decoding="async" fetchpriority="high">`;
const device = (key, alt) => `<picture><source media="(max-width:720px)" srcset="assets/company/hero-${key}-small.webp?v=2">${image('assets/company/hero-'+key+'-wide.webp?v=2',alt,1500,860)}</picture>`;
const browserBar = '<div class="sheet-bar" aria-hidden="true"><i></i><i></i><i></i></div>';
const coverArt = {
  sales: () => photo('sales','提案資料を広げ、商談相手と内容を確認する場面のイメージ。'),
  retail: () => photo('retail','量販店の催事カウンターでスタッフが来場者に商品を説明する場面のイメージ。'),
  base: () => `<div class="base-sheet" data-media-frame>${browserBar}${image('assets/base-tree.jpg','紹介した方と紹介された方のつながりを示すCDM BASEのデモ画面。',1600,1222)}</div>`,
  gate: () => `<div class="gate-clock" aria-hidden="true"></div><div class="device-art" data-media-frame>${device('appointment','日程を調整する仕事を表すヘッドセットと卓上カレンダー。')}</div>`,
  website: () => `<div class="site-map" aria-label="サイトの構成例"><div class="site-map-main">${browserBar}<div class="mini-mast"><strong>会社案内</strong><span aria-hidden="true"></span></div></div><div class="map-branches"><b>会社概要</b><b>事業内容</b><b>お問い合わせ</b></div></div>`,
  lp: () => `<div class="landing-stack" aria-label="商品紹介ページの構成例"><div class="landing-leaf leaf-offer"><span>商品を知る</span><div class="leaf-object" aria-hidden="true"></div></div><div class="landing-leaf leaf-price"><span>内容を確かめる</span><i aria-hidden="true"></i></div><div class="landing-leaf leaf-act"><span>問い合わせる</span><b aria-hidden="true">↗</b></div></div>`,
  manual: () => `<div class="manual-sheets"><div class="manual-page"><div class="manual-binding" aria-hidden="true"></div><strong>業務手順書</strong><ul><li>準備するもの</li><li>作業の進め方</li><li>完了の確認</li></ul></div></div>`
};
const captions = {
  sales:'営業代行の商談イメージ', retail:'量販店での接客イメージ',
  base:'CDM BASE の紹介ツリー（デモ画面）', gate:'相手探し・声かけ・日程調整',
  website:'ホームページの構成例', lp:'商品紹介から問い合わせまでの流れ', manual:'手順書にまとめる内容の例'
};

export function serviceCover(file) {
  if (file === 'business-systems.html') return salesCycle();
  const c = covers[file];
  if (!c) return '';
  return `<header class="service-opening opening-${c.mood}"><div class="opening-text">
    <p class="opening-label">${c.label}</p><h1>${c.lines.map(line=>`<span>${line}</span>`).join('')}</h1>
    <p class="opening-lead">${c.lead}</p><div class="opening-actions">${link(...c.action,'opening-primary')}${c.more ? link(...c.more,'opening-secondary') : ''}</div></div>
    <figure class="opening-figure"><div class="opening-stage"${['sales','retail'].includes(c.mood) ? ' data-media-frame' : ''}>${coverArt[c.mood]()}</div><figcaption>${captions[c.mood]}</figcaption></figure></header>`;
}

// 記事の入口には、本文の種類に合う表紙を出す。手続き・規約は見出しを短く保つ。
const sectionArt = {
  'business.html':'sectors', 'fieldwork.html':'sectors', 'about.html':'identity',
  'company.html':'identity', 'history.html':'history', 'numbers.html':'history',
  'philosophy.html':'identity', 'message.html':'person', 'strength.html':'sectors',
  'cases.html':'sectors',
  'contact.html':'contact', 'quality.html':'manual', 'flow.html':'manual', 'faq.html':'manual',
  'partner.html':'sales', 'careers.html':'sales', 'recruit.html':'retail', 'jobs.html':'retail',
  'news.html':'identity', 'news-base.html':'crm', 'news-services.html':'sectors',
  'news-recruit.html':'retail', 'news-renewal.html':'identity'
};
function sectionImage(kind) {
  if (kind === 'sectors') return `<div class="sector-strip" aria-hidden="true"><div><img src="assets/company/hero-crm-small.webp?v=2" width="900" height="540" alt=""></div><div>${photo('sales')}</div><div>${photo('retail')}</div></div>`;
  if (kind === 'sales' || kind === 'retail') return photo(kind);
  if (kind === 'crm') return device('crm','');
  if (kind === 'person') return image('assets/ceo-iwao.jpg','合同会社CDMの代表社員、岩男大輝。',800,1200);
  if (kind === 'manual') return '<div class="chapter-paper" aria-hidden="true"><i></i><i></i><i></i></div>';
  if (kind === 'history') return '<div class="chapter-year"><small>合同会社CDM 設立</small><strong>2025<span>.02</span></strong></div>';
  return '<img class="chapter-logo" src="assets/brand/cdm-yoko.svg" width="437" height="145" alt="合同会社CDM">';
}
export function sectionCover(file, page, title) {
  if (page.caseCover) {
    const {label, headline, photo:scene, alt, caption, links} = page.caseCover;
    const [small, large, height] = scene === 'retail' ? [720,1400,933] : [640,1200,scene === 'case-salon' ? 801 : 800];
    const path = `assets/editorial/${scene}`;
    return `<header class="chapter-cover case-cover"><div class="case-cover-copy">
      <p class="case-cover-label">${label}</p><h1>${headline}</h1><p class="chapter-lead">${page.lead}</p>
      <nav class="case-cover-links" aria-label="このページの支援内容">${links.map(([url,name]) => link(url,name)).join('')}</nav></div>
      <figure class="chapter-art case-cover-photo" data-media-frame>
        <img src="${path}-${small}.webp" srcset="${path}-${small}.webp ${small}w, ${path}-${large}.webp ${large}w" sizes="(max-width:720px) 92vw, (max-width:1320px) 46vw, 600px" width="${large}" height="${height}" decoding="async" fetchpriority="high" alt="${alt}">
        <figcaption>${caption}</figcaption></figure></header>`;
  }
  const kind = sectionArt[file];
  if (page.guideData) {
    const {guide, field} = page.guideData;
    return `<header class="chapter-cover guide-cover guide-${field.key}"><div><p class="opening-label">${field.name}の仕事ガイド</p><h1>${title}</h1><p class="chapter-lead">${page.lead}</p><a class="chapter-jump" href="#work-tool">確認項目を見る <span aria-hidden="true">↓</span></a></div>
      <div class="guide-plate"><p>${guide.tool}</p><ul>${guide.rows.map(([key])=>`<li>${key}</li>`).join('')}</ul></div></header>`;
  }
  if (kind === 'contact') {
    return `<header class="chapter-cover contact-cover"><div><h1>${title}</h1><p class="chapter-lead">${page.lead}</p></div>
      <nav class="contact-routes" aria-label="相談方法を選ぶ">${link('#contact-form','メール作成フォームへ')}${link('https://lin.ee/u4CAtoE','公式LINEで相談')}${link('meeting/','オンライン相談の日程を選ぶ')}</nav></header>`;
  }
  if (!kind) return '';
  return `<header class="chapter-cover chapter-${kind}"><div><h1>${title}</h1><p class="chapter-lead">${page.lead}</p></div>
    <figure class="chapter-art">${sectionImage(kind)}${kind === 'sales' || kind === 'retail' ? '<figcaption>'+captions[kind]+'</figcaption>' : ''}</figure></header>`;
}
